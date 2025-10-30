#!/bin/bash

# commit_all.sh - Commit changes in all submodules and main repository
# This script reads .gitmodules, iterates through each submodule,
# commits any uncommitted changes, and finally commits the main repository

set -e  # Exit on any error

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Function to check if there are uncommitted changes
has_uncommitted_changes() {
    local repo_path="$1"
    cd "$repo_path"
    
    # Check for staged changes
    if ! git diff --cached --quiet 2>/dev/null; then
        return 0  # Has staged changes
    fi
    
    # Check for unstaged changes
    if ! git diff --quiet 2>/dev/null; then
        return 0  # Has unstaged changes
    fi
    
    # Check for untracked files
    if [ -n "$(git ls-files --others --exclude-standard 2>/dev/null)" ]; then
        return 0  # Has untracked files
    fi
    
    return 1  # No changes
}

# Function to commit changes in a repository
commit_repo() {
    local repo_path="$1"
    local repo_name="$2"
    local original_dir="$(pwd)"
    
    print_status "Checking $repo_name..."
    
    if [ ! -d "$repo_path" ]; then
        print_warning "Directory $repo_path does not exist, skipping..."
        return 0
    fi
    
    cd "$repo_path"
    
    # Check if it's a git repository (handle both .git directory and .git file for submodules)
    if [ ! -e ".git" ]; then
        print_warning "$repo_name is not a git repository, skipping..."
        cd "$original_dir"
        return 0
    fi
    
    if has_uncommitted_changes "."; then
        print_status "Found uncommitted changes in $repo_name"
        
        # Add all changes
        git add .
        
        # Get current timestamp for commit message
        timestamp=$(date '+%Y-%m-%d %H:%M:%S')
        commit_message="Auto-commit: $timestamp"
        
        # Allow user to provide custom commit message
        if [ -n "$COMMIT_MESSAGE" ]; then
            commit_message="$COMMIT_MESSAGE"
        fi
        
        # Commit changes
        if git commit -m "$commit_message"; then
            print_success "Committed changes in $repo_name"
            
            # Push if PUSH_CHANGES is set
            if [ "$PUSH_CHANGES" = "true" ]; then
                print_status "Pushing changes in $repo_name..."
                if git push; then
                    print_success "Pushed changes in $repo_name"
                else
                    print_warning "Failed to push changes in $repo_name"
                fi
            fi
        else
            print_error "Failed to commit changes in $repo_name"
        fi
    else
        print_status "No uncommitted changes in $repo_name"
    fi
    
    cd "$original_dir"
}

# Function to parse .gitmodules and get submodule paths
get_submodule_paths() {
    if [ ! -f ".gitmodules" ]; then
        print_warning ".gitmodules file not found"
        return 0
    fi
    
    # Parse .gitmodules file to extract paths
    grep -E "^\s*path\s*=" .gitmodules | sed 's/.*path[[:space:]]*=[[:space:]]*//' | tr -d '"'
}

# Main script
main() {
    print_status "Starting commit_all.sh script..."
    
    # Check if we're in a git repository
    if [ ! -d ".git" ]; then
        print_error "Not in a git repository root directory"
        exit 1
    fi
    
    # Store original directory
    original_dir="$(pwd)"
    
    # Get submodule paths
    submodule_paths=$(get_submodule_paths)
    
    if [ -z "$submodule_paths" ]; then
        print_warning "No submodules found in .gitmodules"
    else
        print_status "Found submodules: $(echo "$submodule_paths" | tr '\n' ' ')"
        
        # Iterate through each submodule
        while IFS= read -r submodule_path; do
            if [ -n "$submodule_path" ]; then
                commit_repo "$submodule_path" "submodule:$submodule_path"
            fi
        done <<< "$submodule_paths"
    fi
    
    # Finally, commit the main repository
    print_status "Checking main repository..."
    commit_repo "." "main repository"
    
    print_success "commit_all.sh completed successfully!"
}

# Help function
show_help() {
    echo "Usage: $0 [OPTIONS]"
    echo ""
    echo "Commit changes in all submodules and main repository"
    echo ""
    echo "Options:"
    echo "  -h, --help              Show this help message"
    echo "  -m, --message MESSAGE   Use custom commit message"
    echo "  -p, --push              Push changes after committing"
    echo ""
    echo "Environment Variables:"
    echo "  COMMIT_MESSAGE          Custom commit message"
    echo "  PUSH_CHANGES           Set to 'true' to push changes"
    echo ""
    echo "Examples:"
    echo "  $0                                    # Basic usage"
    echo "  $0 -m \"Fix bug in components\"        # Custom message"
    echo "  $0 -p                                 # Commit and push"
    echo "  COMMIT_MESSAGE=\"Update\" $0           # Using env var"
}

# Parse command line arguments
while [[ $# -gt 0 ]]; do
    case $1 in
        -h|--help)
            show_help
            exit 0
            ;;
        -m|--message)
            COMMIT_MESSAGE="$2"
            shift 2
            ;;
        -p|--push)
            PUSH_CHANGES="true"
            shift
            ;;
        *)
            print_error "Unknown option: $1"
            show_help
            exit 1
            ;;
    esac
done

# Run main function
main