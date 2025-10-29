#!/bin/bash

# Install Deno script for macOS/Linux
echo "🦕 Installing Deno..."

# Check if Deno is already installed
if command -v deno &> /dev/null; then
    echo "✅ Deno is already installed: $(deno --version | head -n1)"
    exit 0
fi

# Install Deno using the official installer
curl -fsSL https://deno.land/install.sh | sh

# Add to PATH for current session
export PATH="$HOME/.deno/bin:$PATH"

# Add to shell profile
if [[ "$SHELL" == *"zsh"* ]]; then
    echo 'export PATH="$HOME/.deno/bin:$PATH"' >> ~/.zshrc
    echo "✅ Added Deno to ~/.zshrc"
elif [[ "$SHELL" == *"bash"* ]]; then
    echo 'export PATH="$HOME/.deno/bin:$PATH"' >> ~/.bashrc
    echo "✅ Added Deno to ~/.bashrc"
fi

echo "🎉 Deno installation complete!"
echo "📝 Please restart your terminal or run: source ~/.zshrc (or ~/.bashrc)"
echo "🚀 Then you can run: deno task dev"