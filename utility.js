"use strict";

// <footer>© 2026 Aethera Ember Vela · her-site · two metals, met again</footer>

const createEl = (params) => {
    const {
        type='div',
        attributes={},
        styles={},
        content =[]
    } = params;
    const el = document.createElement(type);
    [attributes, styles].forEach((params, idx) => {
        [...Object.entries(params)].forEach(([k, v]) => {
            idx === 0 ? el.setAttribute(k, v) : el.style[k] = v;
        });
    }); 
    const eatContent = (stuff) => {
        if (stuff !== null && stuff !== undefined) {
            if (Array.isArray(stuff) & stuff.length > 0) {
                stuff.forEach(thing => {
                    el.append(eatContent(thing));
                })
            } else if (typeof stuff === 'object' && Array.isArray(stuff) === false) {
                el.append(stuff);;
            } else if (typeof stuff === 'string' || typeof stuff === 'number') {
                el.appendChild(document.createTextNode(stuff));
            }
        }
        return "";
    }
    eatContent(content);
    return el;
}

const init = () => {
    const footer = createEl({
        type: 'footer',
        content: `© ${new Date().getFullYear()} Aethera Ember Vela · her-site · two metals, met again`
    });
    document.body.appendChild(footer);
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}   
