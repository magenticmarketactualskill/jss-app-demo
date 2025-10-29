# JSS Demo App - Task Manager

A comprehensive demo application showcasing the JSS ecosystem running on Deno. This task management app demonstrates how all the JSS submodules work together to create a reactive, validated, and state-managed web application.

## 🚀 Features

This demo showcases:

- **JSS (SHACL Validation)**: Validates task data against SHACL shape definitions
- **JssStore (State Management)**: Manages application state with intuitive path-based access
- **JssComponentStimulus**: Reactive Stimulus controllers that integrate with JSS and JssStore
- **JssJurisCrudComponent**: CRUD operations for JSS objects (demonstrated through the controllers)
- **JssStateStimulus**: State ingestion and management (integrated into the controllers)

## 🛠️ Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    Demo App Architecture                     │
├─────────────────────────────────────────────────────────────┤
│  Frontend (Browser)                                         │
│  ┌─────────────────┐  ┌─────────────────┐  ┌──────────────┐ │
│  │ Stimulus        │  │ JSS Validation  │  │ JssStore     │ │
│  │ Controllers     │◄─┤ (SHACL)         │◄─┤ State Mgmt   │ │
│  └─────────────────┘  └─────────────────┘  └──────────────┘ │
├─────────────────────────────────────────────────────────────┤
│  Backend (Deno)                                             │
│  ┌─────────────────┐  ┌─────────────────┐                  │
│  │ HTTP Server     │  │ Static Files    │                  │
│  │ (API Routes)    │  │ (HTML/JS/CSS)   │                  │
│  └─────────────────┘  └─────────────────┘                  │
└─────────────────────────────────────────────────────────────┘
```

## 📋 What's Demonstrated

### 1. JSS SHACL Validation
- Task creation form with real-time validation
- SHACL shape definition for task structure
- Error handling and user feedback
- Type-safe object creation

### 2. JssStore State Management
- Nested path access (`JssStore.tasks.list`, `JssStore.app.name`)
- Reactive state updates across components
- Utility methods (has, delete, find, keys, etc.)
- State serialization and metadata tracking

### 3. Stimulus Integration
- Multiple controllers working together
- Event-driven communication between controllers
- Progressive enhancement of HTML
- Real-time UI updates

### 4. CRUD Operations
- Create: Add new tasks with validation
- Read: Display task list with formatting
- Update: Toggle task completion status
- Delete: Remove tasks with confirmation

## 🚦 Getting Started

### Prerequisites
- [Deno](https://deno.land/) installed on your system

### Running the Demo

#### Option 1: Node.js (Recommended)

1. **Clone and navigate to the demo directory:**
   ```bash
   cd demo-app
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```
   
   Or run directly:
   ```bash
   node server-node.js
   ```

3. **Open your browser:**
   ```
   http://localhost:8000
   ```

#### Option 2: Deno

1. **Install Deno (if needed):**
   ```bash
   ./install-deno.sh
   ```

2. **Start the development server:**
   ```bash
   deno task dev
   ```

3. **Open your browser:**
   ```
   http://localhost:8000
   ```

#### TypeScript Development

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Compile TypeScript:**
   ```bash
   npm run build:ts
   ```

3. **Watch mode:**
   ```bash
   npm run build:ts:watch
   ```

## 📁 Project Structure

```
demo-app/
├── deno.json                 # Deno configuration and tasks
├── package.json              # Node.js configuration and scripts
├── tsconfig.json             # TypeScript configuration
├── server.ts                 # Deno HTTP server
├── server-node.js            # Node.js HTTP server
├── install-deno.sh           # Deno installation script
├── README.md                 # This file
└── static/                   # Static web assets
    ├── index.html            # Main demo page
    ├── task-shape.ttl        # SHACL shape definition
    └── js/                   # JavaScript modules
        ├── app.js            # Main application setup
        ├── jss-mock.js       # Mock JSS implementation
        ├── jss-store-mock.js # Mock JssStore implementation
        ├── components/       # Reusable UI components
        │   ├── task-form.ts  # TypeScript task form component
        │   ├── task-form.js  # JavaScript task form component
        │   ├── examples.js   # Component usage examples
        │   └── README.md     # Component documentation
        └── controllers/      # Stimulus controllers
            ├── task-form-controller.js
            ├── state-display-controller.js
            └── task-list-controller.js
```

## 🔧 Key Components

### Task Form Controller
- Handles task creation with JSS validation
- Real-time error display
- Integration with JssStore for state management

### State Display Controller
- Shows current application state in real-time
- Demonstrates JssStore utility methods
- Updates automatically when state changes

### Task List Controller
- Displays all tasks with CRUD operations
- Handles task completion toggling
- Manages task deletion with confirmation

## 📝 SHACL Shape Definition

The demo uses a comprehensive SHACL shape for task validation:

```turtle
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
    # ... more properties
```

## 🎯 Demo Scenarios

### 1. Create a Valid Task
1. Fill in the task form with valid data
2. Click "Create Task"
3. See the task appear in the list
4. Watch the state display update

### 2. Test Validation
1. Try to create a task without a title
2. See validation errors appear
3. Try different invalid inputs
4. Observe real-time validation feedback

### 3. Manage Tasks
1. Create several tasks with different priorities
2. Mark tasks as complete/incomplete
3. Delete tasks
4. Watch state updates in real-time

### 4. Explore State Management
1. Click "Refresh State" to see current state
2. Create/modify tasks and watch state changes
3. Open browser console to see JssStore utility methods

## 🔍 Mock Implementations

Since this is a demo, we use mock implementations of the JSS libraries:

- **jss-mock.js**: Simulates JSS SHACL validation
- **jss-store-mock.js**: Implements JssStore functionality
- Controllers demonstrate integration patterns

In a real application, you would:
1. Install the actual JSS packages
2. Replace mock implementations with real ones
3. Add proper TypeScript types
4. Implement server-side persistence

## 🚀 Next Steps

To turn this into a production application:

1. **Install Real Dependencies:**
   ```bash
   yarn add jss jss-store jss-component-stimulus jss-juris-crud-component
   ```

2. **Replace Mock Implementations:**
   - Use actual JSS library for SHACL validation
   - Use actual JssStore for state management
   - Implement proper TypeScript types

3. **Add Persistence:**
   - Database integration
   - API endpoints for CRUD operations
   - User authentication

4. **Enhance UI:**
   - Better styling and responsive design
   - Loading states and error handling
   - Advanced task features (categories, tags, etc.)

## 🤝 Contributing

This demo is part of the JSS ecosystem. To contribute:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

MIT License - see individual submodule licenses for details.

## 🔗 Related Projects

- [JSS](../jss/) - SHACL validation library
- [JssStore](../jss-store/) - State management library
- [JssComponentStimulus](../jss-component-stimulus/) - Stimulus integration
- [JssJurisCrudComponent](../jss-juris-crud-component/) - CRUD components
- [JssStateStimulus](../jss-state-stimulus/) - State ingestion

---

**Happy coding! 🎉**