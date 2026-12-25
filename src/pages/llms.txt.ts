import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';

export async function GET(context: APIContext) {
  const site = context.site ?? new URL('https://joniec.dev');
  const posts = (await getCollection('blog')).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
  );

  const projectLines = posts
    .filter((post) => Boolean(post.data.project))
    .map((post) => {
      const project = post.data.project!;
      const postUrl = new URL(`/blog/${post.id}`, site).toString();
      return `- [${project.name}](${project.url}): ${project.description}. Write-up: [${post.data.title}](${postUrl}).`;
    });

  const articlesLines = posts.map((post) => {
    const postUrl = new URL(`/blog/${post.id}`, site).toString();
    const dateStr = post.data.pubDate.toISOString().slice(0, 10);
    return `- [${post.data.title}](${postUrl}) (${dateStr}): ${post.data.description}`;
  });

  const lines = [
    '# Jakub Joniec',
    '',
    '> Personal website and blog of Jakub Joniec (joniec.dev) — focused on systems integration, practical automation, Linux/Windows infrastructure, Zero Trust security, and building custom tooling that connects separate systems into reliable workflows.',
    '',
    '## Focus Areas',
    '',
    '- **Integrations and Automation:** Turning tedious manual work into consistent, maintainable workflows through scripts, REST APIs, and integrations between applications.',
    '- **Infrastructure and Homelab Architecture:** Quality over quantity—a compact, dependable Proxmox VE and redundant ZFS environment with isolated services, centrally administered through one controlled entry point and monitored for service health.',
    '- **Zero Trust Made Simple:** Default-deny network separation, HTTPS reverse proxies, passkey-based SSO with Authentik, external access independent of home IP via Cloudflare and a VPS, and local DNS designed for low day-to-day friction.',
    '',
    '## Tech Stack',
    '',
    '- **Linux:** Base OS for servers, containers, and virtual machines.',
    '- **Windows:** Workstation administration, diagnostics, and troubleshooting.',
    '- **Python:** Practical automation scripts, tooling, and REST APIs.',
    '- **PowerShell:** Scripting, remote diagnostics, and process automation.',
    '- **Ansible:** Deployments and configuration changes across hosts.',
    '- **Microsoft 365:** MDM operations, tooling, and workflow automation.',
    '- **Proxmox VE:** Virtual machines, LXC containers, virtual networks, firewall rules, and redundant ZFS.',
    '- **Docker:** Multi-host management with Portainer and Compose stacks.',
    '- **Authentik:** SSO with passkeys and OAuth2 application integrations.',
    '- **Cloudflare:** Zero Trust tunnels, DNS management, and Pages hosting.',
    '',
    ...(projectLines.length > 0 ? ['## Open-Source Projects', '', ...projectLines, ''] : []),
    ...(articlesLines.length > 0 ? ['## Articles', '', ...articlesLines, ''] : []),
    '## Background',
    '',
    'Based in Poland, Jakub is pursuing a part-time Computer Science engineering degree alongside hands-on work in a large distributed enterprise IT environment (L2 onsite operations across standard and specialized technical stations under strict SLAs). He takes a practical, language-agnostic approach—combining code, scripting, hardware, or AI-based tools as needed to solve the actual problem, and focusing on replacing repetitive manual processes with repeatable automation. Earlier experience includes building production tools during internships, coordinating small teams on larger technical projects, and completing various technical courses and industry qualifications.',
    '',
    '## Outside Work',
    '',
    'Filming trips and events with camera gear, minimalist logo/branding and UI design (including this website), cycling, skiing, and following spaceflight and live rocket launches.',
    '',
    '## Site Map',
    '',
    `- [Home](${new URL('/', site).toString()}): Overview of focus areas, tech stack, latest blog post, and contact links.`,
    `- [About](${new URL('/about', site).toString()}): Background, IT journey, current work and studies, homelab approach, and interests outside tech.`,
    `- [Blog](${new URL('/blog', site).toString()}): Articles and notes on technology, personal projects, design, and other topics.`,
    `- [RSS Feed](${new URL('/rss.xml', site).toString()}): Full-text RSS feed of blog articles.`,
    `- [Sitemap](${new URL('/sitemap-index.xml', site).toString()}): XML sitemap of indexed pages.`,
    '',
    '## Contact',
    '',
    '- Email: [jakub@joniec.dev](mailto:jakub@joniec.dev)',
    '- GitHub: [github.com/joniecdev](https://github.com/joniecdev)',
    '- LinkedIn: [linkedin.com/in/jakubjoniec](https://linkedin.com/in/jakubjoniec)',
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
}
