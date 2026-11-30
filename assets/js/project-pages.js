(function () {
  'use strict';

  var projects = {
    'haven-operations-studio': {
      title: 'Haven Operations Studio', category: 'AI Automation · Hospitality Workspace',
      heading: 'Three workflows. Clear evidence. Human review.',
      description: 'A local hospitality automation application that brings guest enquiries, staff knowledge, and reservation/payment checks into one workspace. Explore the working application through screenshots below.',
      contribution: 'I developed this portfolio demonstration with Codex, combining a browser interface, a local Node.js server, deterministic workflow logic, and optional live Codex responses. Haven House, its guests, and its policies are fictional.',
      solution: 'Guest Concierge classifies enquiries and prepares replies for review. Staff Knowledge Desk retrieves approved SOP passages and creates onboarding checklists. Operations Watch compares reservation and payment records, surfaces exceptions, and creates review tasks. Shared activity and task views make the next steps visible.',
      capabilities: ['Guest enquiry routing & reply drafts', 'Approved SOP retrieval & onboarding', 'Reservation/payment reconciliation', 'Review tasks & activity history'],
      tools: ['JavaScript', 'Node.js', 'HTML / CSS', 'Codex CLI'], featuredImage: 0,
      statusLabel: 'Local application · Screenshot walkthrough',
      featuresHeading: 'Inside the automation workspace.',
      groups: [
        { title: 'Guest Concierge', text: 'Rules classify enquiries, identify missing reservation or date details, and route follow-up work. Templates prepare a reply; optional live Codex refines supported normal-priority drafts. Staff review the supporting policy before simulated approval. No guest message is sent.' },
        { title: 'Staff Knowledge Desk', text: 'Keyword search returns exact passages from approved SOPs, with document titles and version numbers. An optional Codex path generates answers using approved sources. Demo roles filter retrieval, while an onboarding checklist tracks training steps. SOP edits increment the current version and prevent approval of stale reply drafts.' },
        { title: 'Operations Watch', text: 'Application code compares amounts in integer cents to flag missing payments, amount differences, unmatched records, and duplicate IDs. Duplicate records are quarantined from financial comparisons. CSV imports and exception exports support inspection; repeated reconciliation reuses existing tasks. Optional Codex summaries explain the results while calculations stay in code.' },
        { title: 'A working local demonstration', text: 'The application runs on a local Node.js server and persists workspace records in a JSON file. Offline workflows use rules, keyword retrieval, and templates; live Codex responses are explicitly requested and require review. There are no connected booking or payment platforms, automatic message delivery, or background scheduling. Role selection demonstrates filtering, rather than production authentication. Screenshots show the captured workspace: its corrected payment records have no current exceptions, while the task view retains earlier review history.' }
      ],
      images: [
        ['assets/img/projects/haven/overview.jpg', 'Workspace overview — three hospitality workflows, approved SOPs, and review-task counts'],
        ['assets/img/projects/haven/concierge.jpg', 'Guest Concierge — enquiry routing, missing dates, and a reviewed Codex reply; approval is simulated'],
        ['assets/img/projects/haven/knowledge.jpg', 'Knowledge Desk — refund-policy search with exact approved passages and source versions'],
        ['assets/img/projects/haven/operations.jpg', 'Operations Watch — corrected sample records reconcile with zero current exceptions'],
        ['assets/img/projects/haven/activity.jpg', 'Activity & tasks — retained review tasks from earlier exceptions and a guest follow-up']
      ]
    },
    'yvanders-nature-hills': {
      title: 'Yvander’s Nature Hills', category: 'Next.js · Full Stack Application',
      heading: 'A hillside retreat, from first impression to reservation.',
      description: 'A hospitality website and booking application that pairs a nature-led visual identity with guest booking interfaces and a dedicated staff workspace.',
      contribution: 'I designed the website and developed the Next.js application with a Supabase database. The work covers the public-facing pages, accommodation discovery and booking interfaces, guest account access, and the staff workspace shown below.',
      solution: 'Visitors explore accommodation, choose dates, arrival times, and guest counts, and use the availability and price-checking interface. Public booking guidance explains 24-hour stays, staff-verified deposits, promo-code handling, and approval emails. A separate staff workspace brings reservation operations, reporting, and website configuration together.',
      capabilities: ['Accommodation discovery', 'Booking & guest interfaces', 'Staff reporting & administration', 'Website & payment settings'],
      tools: ['Next.js', 'React', 'Supabase', 'Netlify'], live: 'https://yvanders-nature-hills.netlify.app/', featuredImage: 0,
      groups: [
        { title: 'A considered visual experience', text: 'Forest-green branding, warm accents, large nature photography, and editorial typography establish the retreat’s character. Accommodation cards keep capacity, pricing, and the next step visible, while shared styling connects the public website and staff workspace.' },
        { title: 'Discover, compare, and plan a stay', text: 'The public site includes accommodation listings and detail pages, category filters, date and guest inputs, arrival times in Philippines time, units or pitches, and promo-code entry. Guest account pages introduce reservations, payment uploads, and campsite updates. Camping and gathering categories are present; their available listings depend on current inventory.' },
        { title: 'A workspace for campsite operations', text: 'The staff workspace includes a period- and accommodation-filtered reporting overview with booking value, verified collections, refunds, and outstanding balances. The workspace also exposes reservations, accommodation, website settings, payment settings, promo codes, administrators, and email/activity sections. Website settings include editable branding, images, and color roles.' },
        { title: 'What you can explore', text: 'Explore accommodation listings, category filters, booking inputs, and the photo gallery on the live website. Guest reservations require sign-in, and staff reporting and configuration require an authorized campsite administrator account. The screenshots below give a closer look at the staff workspace without sharing private account access.' }
      ],
      images: [
        ['assets/img/projects/nature-hills/home.webp', 'Homepage — nature photography, editorial typography, and the stay-search entry point'],
        ['assets/img/projects/nature-hills/accommodations.webp', 'Accommodation cards — clear capacity, nightly pricing, and links to stay details'],
        ['assets/img/projects/nature-hills/stay-search.webp', 'Stay discovery — dates, arrival time, guest count, and accommodation category filters'],
        ['assets/img/projects/nature-hills/overview.webp', 'Staff overview — period filters, booking value, collections, refunds, and balances'],
        ['assets/img/projects/nature-hills/website-settings.webp', 'Website settings — editable logo, image descriptions, and brand color roles']
      ]
    },
    'client-attachments': {
      title: 'Automatically Process Client Attachments', category: 'AI Workflow',
      heading: 'From attachment to organized record',
      description: 'A workflow example for organizing incoming files, extracting key details, and routing them to the right place.',
      solution: 'Make.com connects the incoming file, Gemini-based extraction, Google Drive storage, and a Google Sheets record. The portfolio shows the workflow, not a verified time-savings measurement.',
      capabilities: ['File organization', 'Key-detail extraction', 'Routing', 'Structured record'],
      tools: ['Make.com', 'Gemini AI', 'Google Drive', 'Google Sheets'], image: 'assets/img/automation-case-01.png'
    },
    'lead-follow-up': {
      title: 'Automatically Qualify and Follow Up With Leads', category: 'Lead Automation',
      description: 'Capture and qualify incoming leads automatically, then trigger personalized follow-up sequences based on their responses and behavior.',
      solution: 'The workflow connects lead capture, qualification signals, and follow-up actions so promising enquiries can progress without manual handoffs.',
      capabilities: ['Automated lead capture', 'Instant lead routing', 'Personalized follow-up sequences', 'Enriched CRM data'],
      tools: ['Zapier', 'Webhooks', 'Gmail'], image: 'assets/img/automation-case-02.png'
    },
    'content-repurposing': {
      title: 'Turn One Piece of Content Into Multiple Posts', category: 'Content Automation',
      description: 'Extract highlights from long-form content, rewrite copies for different formats, and prepare multi-channel posts automatically with AI.',
      solution: 'The workflow turns a single source into channel-ready content while preserving a consistent publishing rhythm across formats.',
      capabilities: ['Highlight extraction', 'AI-assisted copywriting', 'Multi-format preparation', 'Consistent post scheduling'],
      tools: ['Zapier', 'ChatGPT', 'AssemblyAI', 'Google Sheets'], image: 'assets/img/automation-case-03.png'
    },
    'ai-support-assistant': {
      title: 'AI Customer Support Assistant', category: 'Conversational AI',
      description: 'An assistant workflow for routine questions, context-aware replies, and routing cases that need a person.',
      solution: 'The example connects n8n, OpenAI, webhooks, and Airtable to handle routine exchanges and hand off more complex cases.',
      capabilities: ['Routine questions', 'Context-aware responses', 'Complex-case routing', 'System handoffs'],
      tools: ['n8n', 'OpenAI', 'Webhooks', 'Airtable'], image: 'assets/img/automation-case-04.png'
    },
    'domain-ichiba': {
      title: 'Domain Ichiba', category: 'Laravel App',
      description: 'Domain marketplace platform with search, filtering, and transaction management built on Laravel.',
      solution: 'The Laravel application brings discovery and transaction workflows together in one focused marketplace experience.',
      capabilities: ['Domain search', 'Filtering', 'Transaction management', 'Marketplace workflow'],
      tools: ['Laravel', 'PHP', 'MySQL'], image: 'assets/img/image.png', live: 'https://www.domainichiba.com/'
    },
    'bentahero': {
      title: 'Bentahero.com', category: 'WordPress Website',
      description: 'Custom WordPress site featuring dynamic content management, responsive design, and custom theme development.',
      solution: 'A custom WordPress build gives the site an adaptable content foundation and a responsive experience across devices.',
      capabilities: ['Custom theme development', 'Dynamic content management', 'Responsive design'],
      tools: ['WordPress', 'PHP', 'CSS'], image: 'assets/img/image2.png', live: 'https://www.bentahero.com/'
    },
    'craftshack': {
      title: 'CraftShack Website', category: 'WordPress Website',
      heading: 'An Elementor Pro build for CraftShack',
      description: 'A marketing agency website I built in WordPress and Elementor Pro. The preview is from a previous site capture.',
      contribution: 'I built the website in WordPress and Elementor Pro, including its page layouts and responsive presentation.',
      solution: 'The Elementor Pro build gave the team editable sections while preserving a consistent presentation across pages.',
      capabilities: ['Elementor Pro pages', 'Responsive layouts', 'Editable content'],
      tools: ['WordPress', 'Elementor Pro', 'CSS'], image: 'assets/img/projects/wordpress-craftshack.jpg', live: 'https://craftshack.ph/', liveLabel: 'Website link'
    },
    'prime-dasma-med': {
      title: 'Prime Dasma Med', category: 'WordPress Website',
      heading: 'A live medical site built in Elementor Pro',
      description: 'A live WordPress website I built for Prime Dasma Med using Elementor Pro.',
      contribution: 'I built the website in WordPress and Elementor Pro and worked through the responsive page layouts.',
      solution: 'The finished website presents the practice and its services in an editable WordPress build across desktop and mobile screens.',
      capabilities: ['Elementor Pro pages', 'Responsive layouts', 'Editable content'],
      tools: ['WordPress', 'Elementor Pro', 'CSS'], image: 'assets/img/projects/wordpress-prime-dasma-med.jpg', live: 'https://primedasmamed.com/'
    },
    'salt-lake-med': {
      title: 'Salt Lake Med', category: 'WordPress Website',
      heading: 'An Elementor Pro site for a medical center',
      description: 'A medical center website I built in WordPress and Elementor Pro.',
      contribution: 'I built the WordPress site and its Elementor Pro pages, including responsive content layouts.',
      solution: 'The site presents the medical center, services, and updates through editable, mobile-responsive pages.',
      capabilities: ['Elementor Pro pages', 'Responsive layouts', 'Editable content'],
      tools: ['WordPress', 'Elementor Pro', 'CSS'], image: 'assets/img/projects/wordpress-salt-lake-med.jpg', live: 'https://saltlakemed.com.ph/'
    },
    'dmc-sta-ana': {
      title: 'DMC Sta. Ana', category: 'WordPress Website',
      heading: 'A medical center website in Elementor Pro',
      description: 'A WordPress website I built for Doctors Medical Center Sta. Ana using Elementor Pro.',
      contribution: 'I built the website in WordPress and Elementor Pro, including the responsive page presentation.',
      solution: 'The site brings the center’s information, services, and updates into an editable website for desktop and mobile.',
      capabilities: ['Elementor Pro pages', 'Responsive layouts', 'Editable content'],
      tools: ['WordPress', 'Elementor Pro', 'CSS'], image: 'assets/img/projects/wordpress-dmc-sta-ana.jpg', live: 'https://dmcstaana.com.ph/'
    },
    'golden-pencil': {
      title: 'Golden Pencil', category: 'WordPress Website',
      heading: 'An agency website built in Elementor Pro',
      description: 'An integrated marketing agency website I built in WordPress and Elementor Pro.',
      contribution: 'I built the website in WordPress and Elementor Pro, including its responsive page layouts.',
      solution: 'The site presents the agency’s services and work in an editable WordPress build.',
      capabilities: ['Elementor Pro pages', 'Responsive layouts', 'Editable content'],
      tools: ['WordPress', 'Elementor Pro', 'CSS'], image: 'assets/img/projects/wordpress-golden-pencil.jpg', live: 'https://goldenpencil.com/'
    },
    'bcr-therapie': {
      title: 'BCR Therapie', category: 'WordPress Website',
      description: 'Custom WordPress site for BCR Therapie with dynamic content management and responsive design.',
      solution: 'The site is built on WordPress to make content updates practical while keeping the public experience responsive.',
      capabilities: ['Custom WordPress build', 'Dynamic content management', 'Responsive design'],
      tools: ['WordPress', 'PHP', 'CSS'], image: 'assets/img/bcrtherapie.png', live: 'https://bcrtherapie.co.uk/'
    },
    'home-of-kufis': {
      title: 'The Home Of Kufis', category: 'WordPress Website',
      description: 'Custom WordPress website for The Home Of Kufis with dynamic content management and responsive design.',
      solution: 'A custom WordPress experience provides an adaptable foundation for managing content and presenting it on any device.',
      capabilities: ['Custom WordPress build', 'Dynamic content management', 'Responsive design'],
      tools: ['WordPress', 'PHP', 'CSS'], image: 'assets/img/homeofkufi.png', live: 'http://thehomeofkufis.co.uk/'
    },
    'queueing-system': {
      title: 'Queueing System', category: 'PHP System', internal: true,
      description: 'PHP queue management system with ticket generation, real-time serving displays, kiosk registration, and multi-counter support.',
      heading: 'From kiosk check-in to the serving counter',
      contribution: 'I built the ticket-generation, kiosk-registration, service-selection, and multi-counter serving workflow.',
      solution: 'The system coordinates ticket generation, service selection, live serving displays, and administrative controls across multiple counters.',
      capabilities: ['Ticket generation', 'Kiosk registration', 'Real-time serving displays', 'Multi-counter support'],
      tools: ['PHP', 'MySQL', 'JavaScript'], featuredImage: 3,
      images: [
        ['assets/img/projects/queueing-system/queueing-system-01.png', 'Queueing System count summary'],
        ['assets/img/projects/queueing-system/queueing-system-02.png', 'Queueing System operator dashboard'],
        ['assets/img/projects/queueing-system/queueing-system-03.png', 'Queueing System serving counters'],
        ['assets/img/projects/queueing-system/queueing-system-04.png', 'Queueing System service selection screen'],
        ['assets/img/projects/queueing-system/queueing-system-05.png', 'Queueing System admin dashboard']
      ]
    },
    'budget-request-system': {
      title: 'Budget Request System', category: 'PHP System', internal: true,
      description: 'Internal financial workflow app for managing budget requests, departmental approvals, and expense tracking.',
      heading: 'From request submission to departmental approval',
      contribution: 'I built a PHP/MySQL system for request submission, departmental approvals, expense tracking, reporting, and role-based access.',
      solution: 'A request form captures submissions, an approval view shows pending requests for review, and reporting brings request and expense records together. Role-based access separates staff actions from departmental review.',
      capabilities: ['Budget request creation', 'Departmental approvals', 'Expense tracking', 'Request review workflow'],
      tools: ['PHP', 'MySQL', 'Bootstrap'],
      images: [
        ['assets/img/projects/budget-request/budget-request-01.png', 'Budget Request System secure login'],
        ['assets/img/projects/budget-request/budget-request-02.png', 'Budget Request System dashboard'],
        ['assets/img/projects/budget-request/budget-request-03.png', 'Budget request creation form'],
        ['assets/img/projects/budget-request/budget-request-04.png', 'Budget requests awaiting approval'],
        ['assets/img/projects/budget-request/budget-request-05.png', 'Budget request review and approval screen']
      ]
    },
    'inventory-management': {
      title: 'Inventory Management', category: 'PHP System', internal: true,
      description: 'Comprehensive inventory tracking system with stock monitoring, detailed reporting, and user access control.',
      heading: 'A controlled path for assets and stock',
      contribution: 'I developed the stock-monitoring, checkout, endorsement, approval, and user-permission workflows.',
      solution: 'The system brings inventory records, stock oversight, order handling, approval work, and access control into a structured internal workflow.',
      capabilities: ['Stock monitoring', 'Inventory catalog', 'Detailed reporting', 'User access control'],
      tools: ['PHP', 'MySQL', 'Bootstrap'],
      images: [
        ['assets/img/projects/inventory-management/inventory-management-01.png', 'Inventory Management System secure login'],
        ['assets/img/projects/inventory-management/inventory-management-02.png', 'Inventory Management System dashboard'],
        ['assets/img/projects/inventory-management/inventory-management-03.png', 'Inventory asset catalog and filters'],
        ['assets/img/projects/inventory-management/inventory-management-04.png', 'Adding an inventory asset to an order'],
        ['assets/img/projects/inventory-management/inventory-management-05.png', 'Inventory checkout cart'],
        ['assets/img/projects/inventory-management/inventory-management-06.png', 'Inventory endorsement order form'],
        ['assets/img/projects/inventory-management/inventory-management-07.png', 'Inventory endorsement approval workflow']
      ]
    }
  };

  var slug = document.body.getAttribute('data-project');
  var project = projects[slug];
  if (!project) return;

  function asset(path) { return '../' + path; }
  function chips(items) { return items.map(function (item) { return '<span class="work__chip tool">' + item + '</span>'; }).join(''); }
  function gallery() {
    var images = project.images || [[project.image, project.title + ' project visual']];
    return images.map(function (image, index) {
      return '<button class="project-detail__gallery-item" type="button" data-gallery-index="' + index + '" aria-label="Open image: ' + image[1] + '"><img src="' + asset(image[0]) + '" alt="' + image[1] + '" loading="' + (index ? 'lazy' : 'eager') + '"><span>' + image[1] + '</span></button>';
    }).join('');
  }

  document.title = project.title + ' | Florence Gutierrez';
  document.body.innerHTML = [
    '<a class="skip-link" href="#project-main">Skip to content</a>',
    '<header class="header scroll-header" id="header"><nav class="nav container">',
    '<a href="../index.html#home" class="nav__logo"><img src="../assets/img/favicon.svg" alt="Florence Gutierrez" class="brand-mark brand-mark--nav"></a>',
    '<div class="nav__menu" id="nav-menu"><ul class="nav__list"><li><a href="../index.html#work" class="nav__link active-link" aria-current="location">Projects</a></li><li><a href="../index.html#about" class="nav__link">About</a></li><li><a href="../index.html#services" class="nav__link">Services</a></li><li><a href="../index.html#skills" class="nav__link">Tech Stack</a></li><li><a href="../index.html#experience" class="nav__link">Experience</a></li><li><a href="../index.html#contact" class="nav__link">Contact</a></li></ul></div>',
    '<a href="../index.html#contact" class="btn btn--outline nav__cta">Let’s talk</a><button class="nav__toggle" id="nav-toggle" aria-label="Toggle menu" aria-expanded="false" aria-controls="nav-menu"><i aria-hidden="true" class="bx bx-menu"></i></button>',
    '</nav></header>',
    '<main class="project-detail" id="project-main">',
    '<section class="project-detail__hero section"><div class="container">',
    '<a class="project-detail__back" href="../index.html#work"><i aria-hidden="true" class="bx bx-arrow-back"></i> All projects</a>',
    '<div class="project-detail__hero-grid"><div><span class="section__label">' + project.category + '</span><h1 class="project-detail__title">' + project.title + '</h1><p class="project-detail__lead">' + project.description + '</p><div class="work__card-chips">' + chips(project.tools) + '</div><div class="project-detail__hero-actions">' + (project.live ? '<a class="btn btn--primary" href="' + project.live + '" target="_blank" rel="noopener">' + (project.liveLabel || 'Visit live site') + ' <i aria-hidden="true" class="bx bx-link-external"></i></a>' : '<span class="work__card-internal"><i aria-hidden="true" class="bx bx-lock-alt"></i> ' + (project.statusLabel || 'Internal system') + '</span>') + '</div></div>',
    '<div class="project-detail__hero-visual"><img src="' + asset((project.images || [[project.image]])[project.images ? (project.featuredImage !== undefined ? project.featuredImage : Math.min(2, project.images.length - 1)) : 0][0]) + '" alt="' + project.title + ' project preview" fetchpriority="high"></div></div></div></section>',
    '<section class="project-detail__details section"><div class="container project-detail__details-grid">',
    '<div><span class="section__label">THE PROJECT</span><h2 class="section__title">' + (project.heading || 'Project scope and implementation') + '</h2></div>',
    '<div class="project-detail__narrative"><div><h2>' + (project.contribution ? 'What I built' : 'Project scope') + '</h2><p>' + (project.contribution || project.description) + '</p></div><div><h2>How it works</h2><p>' + project.solution + '</p></div></div>',
    '</div></section>',
    '<section class="project-detail__capabilities section"><div class="container"><span class="section__label">WHAT IT SUPPORTS</span><div class="project-detail__capability-grid">' + project.capabilities.map(function (item) { return '<div class="project-detail__capability"><h3>' + item + '</h3></div>'; }).join('') + '</div></div></section>',
    project.groups ? '<section class="project-detail__features section"><div class="container"><span class="section__label">INSIDE THE BUILD</span><h2 class="section__title">' + (project.featuresHeading || 'Designed for guests. Built for operations.') + '</h2><div class="project-detail__feature-grid">' + project.groups.map(function (group) { return '<article><h3>' + group.title + '</h3><p>' + group.text + '</p></article>'; }).join('') + '</div></div></section>' : '',
    '<section class="project-detail__showcase section"><div class="container"><span class="section__label">PROJECT VISUALS</span><h2 class="section__title">A closer look at the build.</h2><div class="project-detail__gallery">' + gallery() + '</div></div></section>',
    '<section class="project-detail__cta section"><div class="container"><div><span class="section__label">WORK TOGETHER</span><h2>Have a role or a project in mind?</h2></div><a href="../index.html#contact" class="btn btn--primary">Let’s talk</a></div></section>',
    '</main>',
    '<footer class="footer"><div class="footer__bottom container"><span class="footer__copy">© 2026 Florence Gutierrez. All rights reserved.</span><a href="../index.html#work" class="footer__link">Back to work</a></div></footer>',
    '<div class="lightbox" id="lightbox" aria-hidden="true"><div class="lightbox__backdrop" id="lightbox-backdrop"></div><button class="lightbox__close" id="lightbox-close" aria-label="Close image viewer"><i aria-hidden="true" class="bx bx-x"></i></button><button class="lightbox__nav lightbox__nav--prev" id="lightbox-prev" aria-label="Previous image"><i aria-hidden="true" class="bx bx-chevron-left"></i></button><div class="lightbox__content"><img class="lightbox__img" id="lightbox-img" alt=""><div class="lightbox__details"><span id="lightbox-caption"></span><span class="lightbox__counter" id="lightbox-counter"></span></div></div><button class="lightbox__nav lightbox__nav--next" id="lightbox-next" aria-label="Next image"><i aria-hidden="true" class="bx bx-chevron-right"></i></button></div>'
  ].join('');
  document.querySelector('.lightbox').setAttribute('role', 'dialog');
  document.querySelector('.lightbox').setAttribute('aria-modal', 'true');
  document.querySelector('.lightbox').setAttribute('aria-label', 'Project image preview');
  document.getElementById('lightbox-counter').setAttribute('aria-live', 'polite');
}());
