# JSS Demo Components

This directory contains reusable components for the JSS demo application.

## Components

### TaskForm

A TypeScript/JavaScript component that generates task form HTML with SHACL validation support.

#### Files
- `task-form.ts` - TypeScript version with full type definitions
- `task-form.js` - JavaScript version for browser compatibility

#### Usage

```javascript
import TaskForm from './components/task-form.js';

// Create a basic form
const form = new TaskForm();
document.getElementById('container').innerHTML = form.render();

// Create a form with custom configuration
const customForm = new TaskForm({
  controllerId: 'my-task-form',
  titlePlaceholder: 'Enter your task...',
  showDescription: false
});

// Render with section wrapper
const formWithSection = TaskForm.createWithSection(
  'My Custom Form',
  'Create tasks with validation'
);
```

#### Configuration Options

```typescript
interface TaskFormConfig {
  controllerId?: string;        // Stimulus controller ID (default: 'task-form')
  showTitle?: boolean;          // Show title field (default: true)
  showDescription?: boolean;    // Show description field (default: true)
  titlePlaceholder?: string;    // Title input placeholder
  descriptionPlaceholder?: string; // Description textarea placeholder
}
```

#### Methods

- `render()` - Returns the form HTML
- `renderWithSection(title, description)` - Returns form with section wrapper
- `getFields()` - Returns field configuration array
- `updateField(name, updates)` - Update field configuration
- `addField(field)` - Add new field
- `removeField(name)` - Remove field

#### Field Configuration

```typescript
interface TaskFormField {
  name: string;                 // Field name/ID
  label: string;                // Display label
  type: 'text' | 'textarea' | 'select' | 'date'; // Input type
  required?: boolean;           // Is field required
  placeholder?: string;         // Input placeholder
  options?: Array<{value: string, label: string}>; // Select options
  target: string;               // Stimulus target name
  errorTarget?: string;         // Error display target name
}
```

## Development

### TypeScript Development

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

4. **Development with TypeScript:**
   ```bash
   npm run dev:ts
   ```

### Adding New Components

1. Create TypeScript version in `components/my-component.ts`
2. Create JavaScript version in `components/my-component.js`
3. Export from both files
4. Import and use in `app.js`
5. Update this README

### Component Guidelines

- **Progressive Enhancement**: Components should enhance existing HTML
- **Stimulus Integration**: Use data attributes for Stimulus controllers
- **Type Safety**: Provide TypeScript definitions
- **Browser Compatibility**: Provide JavaScript versions
- **Configurability**: Allow customization through config objects
- **Reusability**: Design for multiple use cases

## Architecture

```
Components/
├── task-form.ts          # TypeScript component
├── task-form.js          # JavaScript version
└── README.md            # This file

Usage Flow:
1. Component renders HTML string
2. HTML inserted into DOM
3. Stimulus controllers connect to data attributes
4. Controllers handle user interactions
5. Components can be re-rendered as needed
```

## Future Components

Potential components to add:

- `TaskList` - Renders task list with CRUD operations
- `StateDisplay` - Shows application state
- `ValidationMessage` - Reusable validation display
- `FormField` - Generic form field component
- `Modal` - Modal dialog component
- `Notification` - Toast/notification component

## Integration with JSS Ecosystem

These components are designed to work seamlessly with:

- **JSS** - SHACL validation integration
- **JssStore** - State management through data attributes
- **Stimulus** - Progressive enhancement and interactivity
- **JssJurisCrudComponent** - CRUD operation patterns
- **JssComponentStimulus** - Reactive component architecture