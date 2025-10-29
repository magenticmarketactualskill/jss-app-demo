// Mock implementation of JSS for demo purposes
// In a real app, this would be the actual JSS library

export class Jss {
    constructor(shaclUrl, shape) {
        this.shaclUrl = shaclUrl;
        this.shape = shape;
    }

    static async create(shaclUrl, config = {}) {
        // Mock SHACL shape parsing
        const shape = await this.parseShape(shaclUrl);
        
        class JssSubclass extends Jss {
            constructor() {
                super(shaclUrl, shape);
            }

            static to_jss(obj) {
                const instance = new JssSubclass();
                const result = instance.validate(obj);
                
                if (!result.conforms && (config.strict !== false)) {
                    throw new Error(`Validation failed: ${result.results.map(r => r.message).join(', ')}`);
                }
                
                return { ...obj, _jssValidated: true };
            }

            static validate(obj) {
                return new JssSubclass().validate(obj);
            }

            validate(obj) {
                const results = [];
                
                // Mock validation based on our task shape
                if (!obj.title || typeof obj.title !== 'string' || obj.title.trim().length === 0) {
                    results.push({
                        path: 'title',
                        message: 'Title is required and must be a non-empty string'
                    });
                }
                
                if (obj.title && obj.title.length > 100) {
                    results.push({
                        path: 'title',
                        message: 'Title must be 100 characters or less'
                    });
                }
                
                if (!obj.priority || !['low', 'medium', 'high'].includes(obj.priority)) {
                    results.push({
                        path: 'priority',
                        message: 'Priority must be one of: low, medium, high'
                    });
                }
                
                if (obj.description && obj.description.length > 500) {
                    results.push({
                        path: 'description',
                        message: 'Description must be 500 characters or less'
                    });
                }
                
                if (obj.dueDate && isNaN(Date.parse(obj.dueDate))) {
                    results.push({
                        path: 'dueDate',
                        message: 'Due date must be a valid date'
                    });
                }
                
                return {
                    conforms: results.length === 0,
                    results
                };
            }
        }
        
        return JssSubclass;
    }

    static async parseShape(shaclUrl) {
        // Mock shape parsing - in real implementation this would parse the TTL file
        return {
            properties: {
                title: { required: true, type: 'string', minLength: 1, maxLength: 100 },
                description: { required: false, type: 'string', maxLength: 500 },
                priority: { required: true, type: 'string', enum: ['low', 'medium', 'high'] },
                dueDate: { required: false, type: 'date' },
                completed: { required: false, type: 'boolean', default: false },
                createdAt: { required: false, type: 'dateTime' }
            }
        };
    }
}

// Make it globally available for demo
window.Jss = Jss;