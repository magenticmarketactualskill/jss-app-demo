/**
 * Mock Juris implementation for demo purposes
 * In a real app, this would be the actual Juris.js library
 */

export class Juris {
  constructor(config = {}) {
    this.components = config.components || {};
    this.layout = config.layout || {};
    this.context = config.context || {};
  }

  render(selector) {
    const element = typeof selector === 'string' ? document.querySelector(selector) : selector;
    if (!element) return;

    const html = this.renderLayout(this.layout);
    element.innerHTML = html;
    
    // Trigger Stimulus to connect to new elements
    if (window.Stimulus) {
      window.Stimulus.start();
    }
  }

  renderLayout(layout) {
    if (typeof layout === 'string') {
      return layout;
    }

    if (Array.isArray(layout)) {
      return layout.map(item => this.renderLayout(item)).join('');
    }

    if (typeof layout === 'object' && layout !== null) {
      // Handle component references
      const componentKeys = Object.keys(layout).filter(key => this.components[key]);
      if (componentKeys.length > 0) {
        const componentKey = componentKeys[0];
        const component = this.components[componentKey];
        const props = layout[componentKey] || {};
        
        if (typeof component === 'function') {
          return component(props, this.context);
        }
        return component;
      }

      // Handle HTML elements
      const htmlKeys = Object.keys(layout).filter(key => !this.components[key]);
      if (htmlKeys.length > 0) {
        const tag = htmlKeys[0];
        const config = layout[tag];
        
        let attributes = '';
        let children = '';
        
        if (config.attributes) {
          attributes = Object.entries(config.attributes)
            .map(([key, value]) => `${key}="${value}"`)
            .join(' ');
        }
        
        if (config.children) {
          children = this.renderLayout(config.children);
        }
        
        return `<${tag}${attributes ? ' ' + attributes : ''}>${children}</${tag}>`;
      }
    }

    return '';
  }

  enhance(element) {
    // Progressive enhancement - find components in existing DOM
    const componentElements = element.querySelectorAll('[data-juris-component]');
    
    componentElements.forEach(el => {
      const componentName = el.getAttribute('data-juris-component');
      const component = this.components[componentName];
      
      if (component && typeof component.enhance === 'function') {
        component.enhance(el, this.context);
      }
    });
  }

  static create(config) {
    return new Juris(config);
  }
}

// Base component class
export class JurisComponent {
  constructor(props = {}, context = {}) {
    this.props = props;
    this.context = context;
  }

  render() {
    return '';
  }

  enhance(element, context = {}) {
    this.context = { ...this.context, ...context };
    // Default enhancement behavior
    element.innerHTML = this.render();
  }

  static create(renderFn) {
    return class extends JurisComponent {
      render() {
        return renderFn(this.props, this.context);
      }
    };
  }
}

// Make globally available
window.Juris = Juris;
window.JurisComponent = JurisComponent;

export default Juris;