FROM rust:latest

WORKDIR /app

# System dependencies (safe baseline)
RUN apt-get update && apt-get install -y \
    ca-certificates \
    pkg-config \
    libssl-dev \
    && rm -rf /var/lib/apt/lists/*

# Copy entire project
COPY . .

# Build
RUN cargo build --release

EXPOSE 4000

# IMPORTANT: binary name MUST match package.name in Cargo.toml
CMD ["./target/release/api-rust"]