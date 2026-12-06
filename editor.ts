interface GrapesJSComponentTypeConfig {
  extend?: string;
  model?: {
    defaults?: Record<string, any>;
    [key: string]: any;
  };
  view?: Record<string, any>;
  isComponent?: (el: HTMLElement) => boolean | Record<string, any>;
}

interface GrapesJSEditor {
  getHtml(): string;
  getCss(): string;
  on(event: string, callback: (...args: any[]) => void): void;
  DomComponents: {
    addType(id: string, config: GrapesJSComponentTypeConfig): void;
  };
  BlockManager: {
    add(id: string, block: Record<string, any>): void;
  };
  Panels: {
    getButton(panelId: string, buttonId: string): { set(key: string, val: any): void } | null;
  };
}

interface GrapesJSGlobal {
  init(config: Record<string, any>): GrapesJSEditor;
}

declare const grapesjs: GrapesJSGlobal;

const initGrapesEditor = (): GrapesJSEditor => {
  const editor = grapesjs.init({
    container: '#gjs',
    fromElement: true,
    height: '100vh',
    width: 'auto',
    storageManager: false,
    allowScripts: 1,
    blockManager: {
      appendOnClick: true,
      blocks: [
        // --- CONTAINERS & LAYOUT ---
        {
          id: 'scroll-box',
          label: 'Scroll Box',
          category: 'Containers',
          attributes: { class: 'fa fa-list-alt' },
          content: `
            <div style="width: 100%; max-width: 400px; height: 200px; overflow-y: auto; border: 1px solid #ccc; padding: 12px; background: #fafafa;">
              <p>Scroll Box Content - Drag elements here or scroll down...</p>
              <p>Item 1</p>
              <p>Item 2</p>
              <p>Item 3</p>
              <p>Item 4</p>
              <p>Item 5</p>
            </div>
          `
        },
        {
          id: 'section',
          label: 'Section / Frame',
          category: 'Containers',
          attributes: { class: 'fa fa-square-o' },
          content: '<section style="padding: 40px 20px; min-height: 120px;"><h2>Section Frame</h2><p>Drop elements inside</p></section>'
        },
        {
          id: '2-columns',
          label: '2 Columns',
          category: 'Containers',
          attributes: { class: 'fa fa-columns' },
          content: `
            <div style="display: flex; gap: 15px; padding: 10px;">
              <div style="flex: 1; min-height: 80px; padding: 10px;">Column 1</div>
              <div style="flex: 1; min-height: 80px; padding: 10px;">Column 2</div>
            </div>
          `
        },

        // --- BASIC ELEMENTS ---
        {
          id: 'text',
          label: 'Text',
          category: 'Basic Elements',
          attributes: { class: 'fa fa-font' },
          content: '<div data-gjs-type="text" style="padding: 10px;">Double-click to edit text</div>'
        },
        {
          id: 'heading',
          label: 'Heading',
          category: 'Basic Elements',
          attributes: { class: 'fa fa-header' },
          content: '<h1 data-gjs-type="text" style="padding: 10px;">Heading Title</h1>'
        },
        {
          id: 'divider',
          label: 'Divider Line',
          category: 'Basic Elements',
          attributes: { class: 'fa fa-minus' },
          content: '<hr style="border: 0; border-top: 1px solid #ccc; margin: 20px 0;" />'
        },

        // --- INPUTS & BUTTONS ---
        {
          id: 'textbox',
          label: 'Text Box',
          category: 'Inputs & Buttons',
          attributes: { class: 'fa fa-i-cursor' },
          content: {
            type: 'custom-input',
            attributes: { type: 'text', placeholder: 'Enter text here...' },
            style: {
              padding: '8px 12px',
              border: '1px solid #ccc',
              'border-radius': '4px',
              width: '220px'
            }
          }
        },
        {
          id: 'textarea',
          label: 'Multi-line Box',
          category: 'Inputs & Buttons',
          attributes: { class: 'fa fa-align-left' },
          content: '<textarea rows="4" placeholder="Type longer text..." style="padding: 8px 12px; border: 1px solid #ccc; border-radius: 4px; width: 250px;"></textarea>'
        },
        {
          id: 'checkbox',
          label: 'Checkbox',
          category: 'Inputs & Buttons',
          attributes: { class: 'fa fa-check-square-o' },
          content: '<label style="display: inline-flex; align-items: center; gap: 6px; cursor: pointer;"><input type="checkbox" /> <span>Checkbox Label</span></label>'
        },
        {
          id: 'dropdown',
          label: 'Dropdown',
          category: 'Inputs & Buttons',
          attributes: { class: 'fa fa-caret-square-o-down' },
          content: '<select style="padding: 8px 12px; border: 1px solid #ccc; border-radius: 4px;"><option>Option 1</option><option>Option 2</option><option>Option 3</option></select>'
        },
        {
          id: 'button',
          label: 'Button',
          category: 'Inputs & Buttons',
          attributes: { class: 'fa fa-hand-pointer-o' },
          content: {
            type: 'custom-button',
            content: 'Click Me',
            attributes: { type: 'button', onclick: "alert('Button clicked!')" },
            style: {
              padding: '10px 20px',
              'background-color': '#3b97e3',
              color: '#ffffff',
              border: 'none',
              'border-radius': '4px',
              cursor: 'pointer',
              'font-size': '14px'
            }
          }
        },
        {
          id: 'image-button',
          label: 'Image Button',
          category: 'Inputs & Buttons',
          attributes: { class: 'fa fa-picture-o' },
          content: {
            type: 'custom-image-button',
            attributes: { onclick: "alert('Image button clicked!')" },
            style: {
              display: 'inline-flex',
              'align-items': 'center',
              gap: '8px',
              padding: '8px 16px',
              'background-color': '#2c3e50',
              color: '#ffffff',
              border: 'none',
              'border-radius': '6px',
              cursor: 'pointer',
              'font-size': '14px'
            },
            components: [
              {
                type: 'image',
                attributes: {
                  src: "data:image/svg+xml;utf8,<svg xmlns='http://w3.org' width='20' height='20' fill='white' viewBox='0 0 24 24'><path d='M8 5v14l11-7z'/></svg>"
                },
                style: { width: '20px', height: '20px' }
              },
              {
                type: 'text',
                content: 'Image Button'
              }
            ]
          }
        },

        // --- MEDIA & EXTRAS ---
        {
          id: 'image',
          label: 'Image',
          category: 'Media & Extras',
          attributes: { class: 'fa fa-image' },
          select: true,
          content: { type: 'image' },
          activate: true
        },
        {
          id: 'video',
          label: 'Video',
          category: 'Media & Extras',
          attributes: { class: 'fa fa-youtube-play' },
          content: {
            type: 'video',
            style: { width: '100%', height: '300px' }
          }
        },
        {
          id: 'link',
          label: 'Link',
          category: 'Media & Extras',
          attributes: { class: 'fa fa-link' },
          content: '<a href="#" style="color: #3b97e3; text-decoration: underline;">Click this link</a>'
        },
        {
          id: 'map',
          label: 'Map',
          category: 'Media & Extras',
          attributes: { class: 'fa fa-map-marker' },
          content: {
            type: 'map',
            style: { width: '100%', height: '250px' }
          }
        }
      ]
    }
  });

  const domc = editor.DomComponents;

  // Custom Button with editable OnClick (JS) trait in Settings (gear icon)
  domc.addType('custom-button', {
    extend: 'text',
    model: {
      defaults: {
        tagName: 'button',
        droppable: false,
        traits: [
          'id',
          'title',
          {
            type: 'text',
            label: 'OnClick (JS)',
            name: 'onclick',
            placeholder: "e.g. alert('Hello!')"
          }
        ]
      }
    },
    isComponent: (el: HTMLElement) => el.tagName === 'BUTTON'
  });

  // Custom Image Button with editable OnClick (JS) trait
  domc.addType('custom-image-button', {
    model: {
      defaults: {
        tagName: 'button',
        droppable: true,
        traits: [
          'id',
          'title',
          {
            type: 'text',
            label: 'OnClick (JS)',
            name: 'onclick',
            placeholder: "e.g. alert('Clicked!')"
          }
        ]
      }
    }
  });

  // Custom Text Box with editable Placeholder and Name traits
  domc.addType('custom-input', {
    model: {
      defaults: {
        tagName: 'input',
        void: true,
        droppable: false,
        traits: [
          'id',
          'name',
          {
            type: 'text',
            label: 'Placeholder',
            name: 'placeholder',
            placeholder: 'Enter placeholder...'
          }
        ]
      }
    },
    isComponent: (el: HTMLElement) => el.tagName === 'INPUT'
  });

  // Open the Blocks panel after the editor finishes rendering
  editor.on('load', () => {
    const openBlocksBtn = editor.Panels.getButton('views', 'open-blocks');
    if (openBlocksBtn) {
      openBlocksBtn.set('active', true);
    }
  });

  return editor;
};

window.addEventListener('DOMContentLoaded', () => {
  initGrapesEditor();
});
