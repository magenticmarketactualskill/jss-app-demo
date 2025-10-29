# JSS Ecosystem Demo

A comprehensive demonstration of the JSS (JavaScript SHACL) ecosystem, showcasing how multiple submodules work together to create a powerful, validated, and reactive web application.

## 🎯 What This Demo Shows

This repository demonstrates a complete task management application built using the JSS ecosystem:

- **JSS** - SHACL-based object validation
- **JssStore** - Intuitive state management with path-based access
- **JssComponentStimulus** - Stimulus controllers for reactive UI
- **JssJurisCrudComponent** - CRUD operations for JSS objects
- **JssStateStimulus** - State ingestion and management

## 🏗️ Repository Structure

```
jss-app-demo/
├── README.md                    # This file
├── .gitmodules                  # Git submodules configuration
├── demo-app/                    # Complete demo application
│   ├── README.md               # Demo-specific documentation
│   ├── deno.json               # Deno configuration
│   ├── package.json            # Node.js configuration
│   ├── server.ts               # Deno server
│   ├── server-node.js          # Node.js server
│   ├── install-deno.sh         # Deno installation script
│   └── static/                 # Web application files
│       ├── index.html          # Main demo page
│       ├── task-shape.ttl      # SHACL shape definition
│       └── js/                 # JavaScript modules
├── jss/                        # JSS validation library (submodule)
├── jss-store/                  # State management library (submodule)
├── jss-component-stimulus/     # Stimulus integration (submodule)
├── jss-juris-crud-component/   # CRUD components (submodule)
└── jss-state-stimulus/         # State ingestion (submodule)
```

## 🚀 Quick Start

### Option 1: Node.js (Recommended)

```bash
# Clone the repository with submodules
git clone --recursive https://github.com/yourusername/jss-app-demo.git
cd jss-app-demo/demo-app

# Start the demo
npm run dev
# or
node server-node.js

# Open http://localhost:8000
```

### Option 2: Deno

```bash
# Install Deno (if not already installed)
./install-deno.sh

# Start the demo
deno task dev

# Open http://localhost:8000
```

## 🎮 Demo Features

### 1. Task Creation with SHACL Validation
- Create tasks with title, description, priority, and due date
- Real-time validation against SHACL shape definitions
- User-friendly error messages for validation failures
- Type-safe object creation using JSS

### 2. State Management with JssStore
- Nested path access: `JssStore.tasks.list`, `JssStore.app.name`
- Automatic state updates across components
- Utility methods: `has()`, `delete()`, `find()`, `keys()`
- State serialization and metadata tracking

### 3. Reactive UI with Stimulus
- Multiple controllers working together seamlessly
- Event-driven communication between components
- Progressive enhancement of HTML
- Real-time updates without page refreshes

### 4. Complete CRUD Operations
- **Create**: Add new tasks with validation
- **Read**: Display formatted task lists
- **Update**: Toggle task completion status
- **Delete**: Remove tasks with confirmation

## 📋 SHACL Shape Example

The demo uses a comprehensive SHACL shape for task validation:

```turtle
@prefix sh: <http://www.w3.org/ns/shacl#> .
@prefix xsd: <http://www.w3.org/2001/XMLSchema#> .
@prefix ex: <http://example.org/> .

ex:TaskShape
    a sh:NodeShape ;
    sh:targetClass ex:Task ;
    sh:property [
        sh:path ex:title ;
        sh:datatype xsd:string ;
        sh:minCount 1 ;
        sh:maxCount 1 ;
        sh:minLength 1 ;
        sh:maxLength 100 ;
    ] ;
    sh:property [
        sh:path ex:priority ;
        sh:datatype xsd:string ;
        sh:minCount 1 ;
        sh:in ( "low" "medium" "high" ) ;
    ] ;
    # ... more properties
```

## 🔧 Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                    JSS Ecosystem Demo                       │
├─────────────────────────────────────────────────────────────┤
│  Browser (Frontend)                                         │
│  ┌─────────────────┐  ┌─────────────────┐  ┌──────────────┐ │
│  │ Stimulus        │  │ JSS Validation  │  │ JssStore     │ │
│  │ Controllers     │◄─┤ (SHACL Shapes)  │◄─┤ State Mgmt   │ │
│  │                 │  │                 │  │ (Path-based) │ │
│  └─────────────────┘  └─────────────────┘  └──────────────┘ │
│           │                     │                    │      │
│           ▼                     ▼                    ▼      │
│  ┌─────────────────────────────────────────────────────────┐ │
│  │              DOM (Progressive Enhancement)              │ │
│  └─────────────────────────────────────────────────────────┘ │
├─────────────────────────────────────────────────────────────┤
│  Server (Deno/Node.js)                                      │
│  ┌─────────────────┐  ┌─────────────────┐                  │
│  │ HTTP Server     │  │ Static Files    │                  │
│  │ (API Routes)    │  │ (HTML/JS/TTL)   │                  │
│  └─────────────────┘  └─────────────────┘                  │
└─────────────────────────────────────────────────────────────┘
```

## 📚 Submodule Documentation

Each submodule has its own comprehensive documentation:

- **[JSS](./jss/README.md)** - SHACL validation library
- **[JssStore](./jss-store/README.md)** - State management with path-based access
- **[JssComponentStimulus](./jss-component-stimulus/README.md)** - Stimulus integration
- **[JssJurisCrudComponent](./jss-juris-crud-component/README.md)** - CRUD components
- **[JssStateStimulus](./jss-state-stimulus/README.md)** - State ingestion

## 🎯 Key Concepts Demonstrated

### 1. SHACL-Based Validation
```javascript
// Define shape in Turtle format
const TaskJss = await Jss.create('./task-shape.ttl');

// Validate and create objects
const task = TaskJss.to_jss({
  title: 'Learn JSS',
  priority: 'high'
});
```

### 2. Path-Based State Management
```javascript
// Store data at nested paths
JssStore.tasks.list([task1, task2, task3]);
JssStore.app.currentUser({ name: 'John' });

// Retrieve data naturally
const tasks = JssStore.tasks.list;
const userName = JssStore.app.currentUser.name;
```

### 3. Reactive Components
```javascript
// Stimulus controller with JSS integration
class TaskFormController extends Controller {
  async validateAndSubmit() {
    const result = this.TaskJss.validate(formData);
    if (result.conforms) {
      JssStore.tasks.list.push(validatedTask);
    }
  }
}
```

## 🧪 Testing the Demo

### Validation Testing
1. Try creating a task without a title → See validation error
2. Enter a title longer than 100 characters → See length validation
3. Select an invalid priority → See enum validation
4. Create a valid task → See success message

### State Management Testing
1. Create multiple tasks → Watch state display update
2. Toggle task completion → See state changes
3. Delete tasks → Observe state cleanup
4. Check browser console for JssStore utility methods

### Component Integration Testing
1. Create a task in one component → See it appear in task list
2. Update task status → Watch multiple components react
3. Delete a task → See state refresh across components

## 🔄 Development Workflow

### Working with Submodules

```bash
# Initialize submodules
git submodule update --init --recursive

# Update all submodules
git submodule update --remote

# Update specific submodule
git submodule update --remote jss

# Make changes in submodule
cd jss
git checkout main
# make changes...
git commit -am "Update JSS"
git push

# Update parent repository
cd ..
git add jss
git commit -m "Update JSS submodule"
```

### Local Development

```bash
# Start demo server
cd demo-app
npm run dev  # or deno task dev

# Make changes to static files
# Server will auto-reload (with --watch flag)

# Test different scenarios
# Open browser dev tools to see console logs
```

## 🚀 Production Deployment

To deploy this demo:

### 1. Deno Deploy
```bash
# Deploy to Deno Deploy
deno deploy --project=jss-demo server.ts
```

### 2. Node.js Hosting
```bash
# Build for production
npm run build

# Deploy to your preferred Node.js host
# (Heroku, Vercel, Railway, etc.)
```

### 3. Static Hosting
The frontend can also be served statically:
```bash
# Serve static files only
# Upload static/ directory to any static host
# (Netlify, Vercel, GitHub Pages, etc.)
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make changes to submodules or demo app
4. Test thoroughly
5. Submit a pull request

### Submodule Contributions
- Each submodule has its own repository
- Contribute directly to individual submodules
- Update this demo to showcase new features

## 📄 License

MIT License - see individual submodule licenses for details.

## 🙏 Acknowledgments

This demo showcases the power of:
- **SHACL** - W3C standard for data validation
- **Stimulus** - Modest JavaScript framework
- **Progressive Enhancement** - Building on solid HTML foundations
- **TypeScript** - Type-safe JavaScript development

## 🔗 Links

- [SHACL Specification](https://www.w3.org/TR/shacl/)
- [Stimulus Framework](https://stimulus.hotwired.dev/)
- [Deno Runtime](https://deno.land/)
- [Node.js](https://nodejs.org/)

---

**🎉 Happy coding with the JSS ecosystem!**