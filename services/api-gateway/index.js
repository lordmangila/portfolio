// Suppress util._extend deprecation warning from http-proxy dependency
// This is a known issue in http-proxy and is harmless
if (process.env.NODE_ENV !== 'development') {
  const originalEmitWarning = process.emitWarning;
  process.emitWarning = function(warning, type, code, ctor) {
    if (code === 'DEP0060' || (typeof warning === 'string' && warning.includes('util._extend'))) {
      return; // Suppress this specific deprecation warning
    }
    return originalEmitWarning.call(this, warning, type, code, ctor);
  };
}

import express from 'express';
import { createProxyMiddleware } from 'http-proxy-middleware';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 8080;

// CORS configuration
const allowedOrigins = process.env.ALLOWED_ORIGINS?.split(',').map(o => o.trim()) || ['*'];
app.use(cors({
  origin: (origin, callback) => {
    // Allow requests with no origin (like mobile apps or curl requests)
    if (!origin) return callback(null, true);
    
    // If '*' is in allowed origins, allow all
    if (allowedOrigins.includes('*')) {
      return callback(null, true);
    }
    
    // Check if origin is in allowed list
    if (allowedOrigins.includes(origin)) {
      return callback(null, true);
    }
    
    callback(new Error('Not allowed by CORS'));
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
  exposedHeaders: ['Content-Type', 'Content-Length']
}));

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'gateway' });
});

// Get backend URLs from environment variables
// Railway services use HTTPS by default
const backendUrls = {
  node: process.env.API_NODE_URL || 'https://api-node-production.up.railway.app',
  go: process.env.API_GO_URL || 'https://api-go-production.up.railway.app',
  php: process.env.API_PHP_URL || 'https://api-php-production.up.railway.app',
  rust: process.env.API_RUST_URL || 'https://api-rust-production.up.railway.app',
};

console.log('Backend URLs:', backendUrls);

// Proxy middleware configuration
const createBackendProxy = (target, pathPrefix) => {
  return createProxyMiddleware({
    target,
    changeOrigin: true,
    secure: true, // Verify SSL certificates
    // Remove the path prefix before forwarding to backend
    // This ensures /api/node/health becomes /health
    pathRewrite: {
      [`^${pathPrefix}`]: ''
    },
    // Remove CORS headers from backend response
    // Gateway's CORS middleware will add the correct ones
    onProxyRes: (proxyRes, req, res) => {
      delete proxyRes.headers['access-control-allow-origin'];
      delete proxyRes.headers['access-control-allow-credentials'];
      delete proxyRes.headers['access-control-allow-methods'];
      delete proxyRes.headers['access-control-allow-headers'];
    },
    onError: (err, req, res) => {
      console.error(`Proxy error for ${req.path}:`, err.message);
      // Ensure CORS headers are set even on error
      if (!res.headersSent) {
        res.status(502).json({
          error: 'Bad Gateway',
          message: `Unable to connect to backend service`,
          path: req.path
        });
      }
    },
    onProxyReq: (proxyReq, req, res) => {
      console.log(`Proxying ${req.method} ${req.originalUrl} -> ${target}${req.url}`);
    }
  });
};

// Route: /api/node/*
app.use('/api/node', createBackendProxy(backendUrls.node, '/api/node'));

// Route: /api/go/*
app.use('/api/go', createBackendProxy(backendUrls.go, '/api/go'));

// Route: /api/php/*
app.use('/api/php', createBackendProxy(backendUrls.php, '/api/php'));

// Route: /api/rust/*
app.use('/api/rust', createBackendProxy(backendUrls.rust, '/api/rust'));

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    error: 'Not Found',
    message: `Route ${req.path} not found`
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({
    error: 'Internal Server Error',
    message: err.message
  });
});

// Start server with error handling
const server = app.listen(PORT, '0.0.0.0', () => {
  console.log(`Gateway server listening on port ${PORT}`);
  console.log('Available routes:');
  console.log('  /api/node/* ->', backendUrls.node);
  console.log('  /api/go/* ->', backendUrls.go);
  console.log('  /api/php/* ->', backendUrls.php);
  console.log('  /api/rust/* ->', backendUrls.rust);
  // Note: If you see a util._extend deprecation warning, it's harmless
  // and comes from the http-proxy dependency. It will be fixed upstream.
});

// Handle server errors
server.on('error', (err) => {
  console.error('Server error:', err);
  process.exit(1);
});

// Handle process termination gracefully
process.on('SIGTERM', () => {
  console.log('SIGTERM received, shutting down gracefully');
  server.close(() => {
    console.log('Server closed');
    process.exit(0);
  });
});

process.on('SIGINT', () => {
  console.log('SIGINT received, shutting down gracefully');
  server.close(() => {
    console.log('Server closed');
    process.exit(0);
  });
});
