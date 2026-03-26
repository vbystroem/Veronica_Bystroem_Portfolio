import { marked } from 'marked';
import fs from 'fs';

const cvMd = fs.readFileSync('src/lib/content/cv.md', 'utf-8');

function wrapSectionsInDetails(md) {
    if (!md) return '';
    const sections = md.split(/^# /m);
    let html = '';
    for (let i = 0; i < sections.length; i++) {
        const section = sections[i].trim();
        if (!section) continue;
        if (i === 0 && !md.startsWith('# ')) {
            html += marked.parse(section);
            continue;
        }
        const lines = section.split(/\r?\n/);
        const title = lines[0].trim();
        const content = lines.slice(1).join('\n').trim();
        const cleanContent = content.replace(/\n---\s*$/, '').trim();
        const renderedTitle = marked.parseInline(title);
        const renderedContent = marked.parse(cleanContent);
        html += `<details class="cv-accordion">\n<summary class="cv-summary">${renderedTitle}</summary>\n<div class="cv-content">\n${renderedContent}</div>\n</details>\n`;
    }
    return html;
}

console.log(wrapSectionsInDetails(cvMd));
