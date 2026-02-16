/**
 * تنظیمات OpenAPI (Swagger) برای API
 */
const swaggerDocument = {
  openapi: '3.0.0',
  info: {
    title: 'Project Music API',
    version: '1.0.0',
    description: 'API مدیریت صفحات و داده‌های سایت'
  },
  servers: [
    { url: 'http://localhost:3000', description: 'سرور توسعه' }
  ],
  paths: {
    '/site': {
      get: {
        summary: 'دریافت کل داده‌های سایت',
        description: 'برندینگ، منو، تماس و صفحات',
        tags: ['Site'],
        responses: {
          200: {
            description: 'داده‌های سایت',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    id: { type: 'string' },
                    siteTitle: { type: 'string' },
                    headerMenu: {
                      type: 'array',
                      items: {
                        type: 'object',
                        properties: {
                          id: { type: 'string' },
                          title: { type: 'string' },
                          slug: { type: 'string' }
                        }
                      }
                    },
                    branding: { type: 'object' },
                    contact: { type: 'object' },
                    pages: { type: 'array' }
                  }
                }
              }
            }
          }
        }
      }
    },
    '/pages': {
      get: {
        summary: 'لیست همه صفحات',
        tags: ['Pages'],
        responses: {
          200: {
            description: 'آرایه صفحات',
            content: {
              'application/json': {
                schema: {
                  type: 'array',
                  items: { $ref: '#/components/schemas/Page' }
                }
              }
            }
          },
          500: { description: 'خطای سرور' }
        }
      },
      post: {
        summary: 'ایجاد صفحه جدید',
        tags: ['Pages'],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/PageInput' }
            }
          }
        },
        responses: {
          201: {
            description: 'صفحه ایجاد شد',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Page' }
              }
            }
          },
          400: {
            description: 'داده نامعتبر',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: { errors: { type: 'array', items: { type: 'string' } } }
                }
              }
            }
          }
        }
      }
    },
    '/pages/{slug}': {
      get: {
        summary: 'دریافت یک صفحه با slug',
        tags: ['Pages'],
        parameters: [
          { name: 'slug', in: 'path', required: true, schema: { type: 'string' } }
        ],
        responses: {
          200: {
            description: 'صفحه',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Page' }
              }
            }
          },
          404: { description: 'صفحه یافت نشد' }
        }
      },
      put: {
        summary: 'بروزرسانی صفحه',
        tags: ['Pages'],
        parameters: [
          { name: 'slug', in: 'path', required: true, schema: { type: 'string' } }
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/PageInput' }
            }
          }
        },
        responses: {
          200: {
            description: 'صفحه بروزرسانی شد',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Page' }
              }
            }
          },
          400: { description: 'داده نامعتبر' },
          404: { description: 'صفحه یافت نشد' }
        }
      },
      delete: {
        summary: 'حذف صفحه',
        tags: ['Pages'],
        parameters: [
          { name: 'slug', in: 'path', required: true, schema: { type: 'string' } }
        ],
        responses: {
          204: { description: 'حذف شد' },
          404: { description: 'صفحه یافت نشد' }
        }
      }
    }
  },
  components: {
    schemas: {
      Page: {
        type: 'object',
        properties: {
          id: { type: 'string' },
          title: { type: 'string' },
          slug: { type: 'string' },
          content: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                type: { type: 'string', enum: ['text', 'video', 'image', 'audio'] },
                value: { type: 'string' }
              }
            }
          }
        }
      },
      PageInput: {
        type: 'object',
        required: ['title', 'slug', 'content'],
        properties: {
          title: { type: 'string' },
          slug: { type: 'string' },
          content: {
            type: 'array',
            items: {
              type: 'object',
              required: ['type', 'value'],
              properties: {
                type: { type: 'string' },
                value: { type: 'string' }
              }
            }
          }
        }
      }
    }
  }
};

module.exports = swaggerDocument;
