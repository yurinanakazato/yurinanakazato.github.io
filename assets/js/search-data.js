// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "publications",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-projects",
          title: "projects",
          description: "My research covers from casmic dawn to the Epoch of Reionization.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-cv",
          title: "cv",
          description: "updated November 2026. Click the right icon for pdf version.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "nav-talks",
          title: "talks",
          description: "* indicates invited talks",
          section: "Navigation",
          handler: () => {
            window.location.href = "/talks/";
          },
        },{id: "nav-outreach-etc",
          title: "Outreach etc.",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/leadership/";
          },
        },{id: "nav-about-me",
          title: "About me",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/personal/";
          },
        },{id: "post-a-post-with-image-galleries",
      
        title: "a post with image galleries",
      
      description: "this is what included image galleries could look like",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2024/photo-gallery/";
        
      },
    },{id: "post-google-gemini-updates-flash-1-5-gemma-2-and-project-astra",
      
        title: 'Google Gemini updates: Flash 1.5, Gemma 2 and Project Astra <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
      
      description: "We’re sharing updates across our Gemini family of models and a glimpse of Project Astra, our vision for the future of AI assistants.",
      section: "Posts",
      handler: () => {
        
          window.open("https://blog.google/technology/ai/google-gemini-update-flash-ai-assistant-io-2024/", "_blank");
        
      },
    },{id: "post-a-post-with-tabs",
      
        title: "a post with tabs",
      
      description: "this is what included tabs in a post could look like",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2024/tabs/";
        
      },
    },{id: "post-a-post-with-typograms",
      
        title: "a post with typograms",
      
      description: "this is what included typograms code could look like",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2024/typograms/";
        
      },
    },{id: "post-a-post-that-can-be-cited",
      
        title: "a post that can be cited",
      
      description: "this is what a post that can be cited looks like",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2024/post-citation/";
        
      },
    },{id: "post-a-post-with-pseudo-code",
      
        title: "a post with pseudo code",
      
      description: "this is what included pseudo code could look like",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2024/pseudocode/";
        
      },
    },{id: "post-a-post-with-code-diff",
      
        title: "a post with code diff",
      
      description: "this is how you can display code diffs",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2024/code-diff/";
        
      },
    },{id: "post-a-post-with-advanced-image-components",
      
        title: "a post with advanced image components",
      
      description: "this is what advanced image components could look like",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2024/advanced-images/";
        
      },
    },{id: "post-a-post-with-vega-lite",
      
        title: "a post with vega lite",
      
      description: "this is what included vega lite code could look like",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2024/vega-lite/";
        
      },
    },{id: "post-a-post-with-geojson",
      
        title: "a post with geojson",
      
      description: "this is what included geojson code could look like",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2024/geojson-map/";
        
      },
    },{id: "post-a-post-with-echarts",
      
        title: "a post with echarts",
      
      description: "this is what included echarts code could look like",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2024/echarts/";
        
      },
    },{id: "post-a-post-with-chart-js",
      
        title: "a post with chart.js",
      
      description: "this is what included chart.js code could look like",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2024/chartjs/";
        
      },
    },{id: "post-a-post-with-tikzjax",
      
        title: "a post with TikZJax",
      
      description: "this is what included TikZ code could look like",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2023/tikzjax/";
        
      },
    },{id: "post-a-post-with-bibliography",
      
        title: "a post with bibliography",
      
      description: "an example of a blog post with bibliography",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2023/post-bibliography/";
        
      },
    },{id: "post-a-post-with-jupyter-notebook",
      
        title: "a post with jupyter notebook",
      
      description: "an example of a blog post with jupyter notebook",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2023/jupyter-notebook/";
        
      },
    },{id: "post-a-post-with-custom-blockquotes",
      
        title: "a post with custom blockquotes",
      
      description: "an example of a blog post with custom blockquotes",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2023/custom-blockquotes/";
        
      },
    },{id: "post-a-post-with-table-of-contents-on-a-sidebar",
      
        title: "a post with table of contents on a sidebar",
      
      description: "an example of a blog post with table of contents on a sidebar",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2023/sidebar-table-of-contents/";
        
      },
    },{id: "post-a-post-with-audios",
      
        title: "a post with audios",
      
      description: "this is what included audios could look like",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2023/audios/";
        
      },
    },{id: "post-a-post-with-videos",
      
        title: "a post with videos",
      
      description: "this is what included videos could look like",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2023/videos/";
        
      },
    },{id: "post-displaying-beautiful-tables-with-bootstrap-tables",
      
        title: "displaying beautiful tables with Bootstrap Tables",
      
      description: "an example of how to use Bootstrap Tables",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2023/tables/";
        
      },
    },{id: "post-a-post-with-table-of-contents",
      
        title: "a post with table of contents",
      
      description: "an example of a blog post with table of contents",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2023/table-of-contents/";
        
      },
    },{id: "post-a-post-with-giscus-comments",
      
        title: "a post with giscus comments",
      
      description: "an example of a blog post with giscus comments",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2022/giscus-comments/";
        
      },
    },{id: "post-displaying-external-posts-on-your-al-folio-blog",
      
        title: 'Displaying External Posts on Your al-folio Blog <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
      
      description: "",
      section: "Posts",
      handler: () => {
        
          window.open("https://medium.com/@al-folio/displaying-external-posts-on-your-al-folio-blog-b60a1d241a0a?source=rss-17feae71c3c4------2", "_blank");
        
      },
    },{id: "post-a-post-with-redirect",
      
        title: "a post with redirect",
      
      description: "you can also redirect to assets like pdf",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/assets/pdf/en-us/example_pdf.pdf";
        
      },
    },{id: "post-a-post-with-diagrams",
      
        title: "a post with diagrams",
      
      description: "an example of a blog post with diagrams",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2021/diagrams/";
        
      },
    },{id: "post-a-post-with-twitter",
      
        title: "a post with twitter",
      
      description: "an example of a blog post with twitter",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2020/twitter/";
        
      },
    },{id: "post-a-distill-style-blog-post",
      
        title: "a distill-style blog post",
      
      description: "an example of a distill-style blog post and main elements",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2018/distill/";
        
      },
    },{id: "post-a-post-with-disqus-comments",
      
        title: "a post with disqus comments",
      
      description: "an example of a blog post with disqus comments",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2015/disqus-comments/";
        
      },
    },{id: "post-a-post-with-math",
      
        title: "a post with math",
      
      description: "an example of a blog post with some math",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2015/math/";
        
      },
    },{id: "post-a-post-with-code",
      
        title: "a post with code",
      
      description: "an example of a blog post with some code",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2015/code/";
        
      },
    },{id: "post-a-post-with-images",
      
        title: "a post with images",
      
      description: "this is what included images could look like",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2015/images/";
        
      },
    },{id: "post-a-post-with-formatting-and-links",
      
        title: "a post with formatting and links",
      
      description: "march &amp; april, looking forward to summer",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2015/formatting-and-links/";
        
      },
    },{id: "news-i-will-stay-in-pisa-italy-for-four-months-i-will-investigate-dusty-outflow-with-prof-andrea-ferrara-at-scuola-normale-superiore",
          title: 'I will stay in Pisa (Italy) for four months. I will investigate dusty...',
          description: "",
          section: "News",},{id: "news-i-have-submitted-new-first-authored-paper-to-arxiv-nakazato-amp-amp-ferrara-2024-we-have-investigated-dusty-outflow-scenario-to-explain-uv-bright-galaxies-at-z-amp-gt-10",
          title: 'I have submitted new first-authored paper to ArXiv! (Nakazato &amp;amp;amp; Ferrara 2024) We...',
          description: "",
          section: "News",},{id: "news-new-website-is-updated",
          title: 'New website is updated!',
          description: "",
          section: "News",},{id: "news-we-held-a-stellar-cluster-workshop-at-the-university-of-tokyo",
          title: 'We held a stellar-cluster workshop at the University of Tokyo.',
          description: "",
          section: "News",},{id: "news-i-have-submitted-a-new-first-authored-paper-to-arxiv-nakazato-et-al-2025-we-have-investigated-the-origin-of-high-oiii-cii-line-ratios-at-high-z-galaxies",
          title: 'I have submitted a new first-authored paper to ArXiv (Nakazato et al. 2025)!...',
          description: "",
          section: "News",},{id: "news-i-gave-a-seminar-talk-at-the-theoretical-astrophysics-group-kyoto-university",
          title: 'I gave a seminar talk at the Theoretical Astrophysics Group, Kyoto University.',
          description: "",
          section: "News",},{id: "news-i-gave-an-invited-talk-at-the-fine-structure-line-workshop-2025",
          title: 'I gave an invited talk at the Fine Structure Line Workshop 2025.',
          description: "",
          section: "News",},{id: "news-i-gave-a-seminar-talk-at-astro-theory-group-hokkaido-university",
          title: 'I gave a seminar talk at Astro Theory Group, Hokkaido University.',
          description: "",
          section: "News",},{id: "news-i-gave-a-talk-at-gas-dust-mini-workshop-in-hiroshima",
          title: 'I gave a talk at Gas/Dust Mini Workshop in Hiroshima.',
          description: "",
          section: "News",},{id: "news-i-gave-a-talk-at-the-asj-meeting-in-yamaguchi",
          title: 'I gave a talk at the ASJ meeting in Yamaguchi.',
          description: "",
          section: "News",},{id: "news-i-completed-my-phd-in-physics-at-the-university-of-tokyo-six-months-ahead-of-schedule",
          title: 'I completed my PhD in Physics at the University of Tokyo six months...',
          description: "",
          section: "News",},{id: "news-i-was-awarded-the-l-oréal-unesco-for-women-in-science-japan-fellowship-for-my-research-on-high-redshift-galaxies-link-in-japanese",
          title: 'I was awarded the L’Oréal-UNESCO For Women in Science Japan Fellowship for my...',
          description: "",
          section: "News",},{id: "news-i-have-joined-the-center-for-computational-astrophysics-cca-flatiron-institute-as-a-flatiron-research-fellow",
          title: 'I have joined the Center for Computational Astrophysics (CCA), Flatiron Institute, as a...',
          description: "",
          section: "News",},{id: "news-our-observing-proposal-on-pah-dust-detection-in-high-z-galaxies-nakazato-et-al-2025-appears-in-the-prima-go-book-volume-2-moullet-et-al-2025",
          title: 'Our observing proposal on PAH dust detection in high-z galaxies (Nakazato et al....',
          description: "",
          section: "News",},{id: "news-my-new-first-author-paper-is-now-available-on-arxiv-nakazato-et-al-2026-this-work-studies-the-spatially-resolved-dust-attenuation-and-re-emission-properties-in-high-redshift-galaxies",
          title: 'My new first-author paper is now available on ArXiv (Nakazato et al. 2026)!...',
          description: "",
          section: "News",},{id: "news-i-gave-a-contribution-talk-at-from-dust-till-dawn-conference-in-leiden",
          title: 'I gave a contribution talk at “From Dust Till Dawn Conference” in Leiden....',
          description: "",
          section: "News",},{id: "news-i-gave-a-contribution-talk-at-the-asj-meeting-in-kyoto",
          title: 'I gave a contribution talk at the ASJ meeting in Kyoto.',
          description: "",
          section: "News",},{id: "news-i-gave-a-keynote-talk-at-the-ishigaki-alma-workshop",
          title: 'I gave a keynote talk at the Ishigaki-ALMA workshop.',
          description: "",
          section: "News",},{id: "news-i-gave-a-contribution-talk-at-the-jwst-tokyo-conference",
          title: 'I gave a contribution talk at the JWST-Tokyo conference.',
          description: "",
          section: "News",},{id: "news-i-gave-a-seminar-talk-at-the-center-for-theory-and-computation-group-university-of-maryland",
          title: 'I gave a seminar talk at the Center for Theory and Computation Group,...',
          description: "",
          section: "News",},{id: "news-i-gave-a-seminar-talk-at-princeton-university",
          title: 'I gave a seminar talk at Princeton University.',
          description: "",
          section: "News",},{id: "news-i-gave-a-seminar-talk-at-umass-amherst",
          title: 'I gave a seminar talk at UMass Amherst.',
          description: "",
          section: "News",},{id: "news-i-visited-utoronto-and-gave-a-short-talk",
          title: 'I visited UToronto and gave a short talk.',
          description: "",
          section: "News",},{id: "news-i-visited-the-university-of-arizona-and-gave-a-seminar-talk-at-noirlab",
          title: 'I visited the University of Arizona and gave a seminar talk at NOIRLab....',
          description: "",
          section: "News",},{id: "news-i-visited-the-american-museum-of-natural-history-and-gave-a-seminar-in-the-department-of-astrophysics",
          title: 'I visited the American Museum of Natural History and gave a seminar in...',
          description: "",
          section: "News",},{id: "news-my-new-first-author-paper-is-now-available-on-arxiv-nakazato-et-al-2026c-in-this-work-we-investigate-dust-growth-and-grain-size-distributions-in-galaxies-at-z-10-15-and-compare-the-predicted-dust-attenuation-and-re-emission-properties-with-jwst-and-alma-observations",
          title: 'My new first-author paper is now available on ArXiv (Nakazato et al. 2026c)!...',
          description: "",
          section: "News",},{id: "news-i-visited-the-space-telescope-science-institute-stsci-and-gave-a-seminar",
          title: 'I visited the Space Telescope Science Institute (STScI) and gave a seminar.',
          description: "",
          section: "News",},{id: "news-i-attended-a-workshop-on-the-future-science-of-nasa-s-habitable-worlds-observatory-hwo-organized-by-the-japanese-team-and-gave-a-talk",
          title: 'I attended a workshop on the future science of NASA’s Habitable Worlds Observatory...',
          description: "",
          section: "News",},{id: "projects-modeling-of-hii-regions-and-chemical-evolution",
          title: 'Modeling of HII regions and chemical evolution',
          description: "using FirstLight simulations",
          section: "Projects",handler: () => {
              window.location.href = "/projects/HII_modeling/";
            },},{id: "projects-origins-of-oiii-cii-ratios-ionized-and-neutral-ism-physics",
          title: 'Origins of [OIII]/[CII] Ratios: Ionized and Neutral ISM Physics',
          description: "Using a sub-pc resolution radiative transfer simulations",
          section: "Projects",handler: () => {
              window.location.href = "/projects/OIII_CII_ratio/";
            },},{id: "projects-first-stellar-cluster-formation-at-z-15-25",
          title: 'First Stellar cluster formation at z = 15 - 25',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/SIGO/";
            },},{id: "projects-morphologies-of-high-redshift-galaxies",
          title: 'Morphologies of high-redshift galaxies',
          description: "using FirstLight simulations",
          section: "Projects",handler: () => {
              window.location.href = "/projects/clumpy_galaxies/";
            },},{id: "projects-contribution-to-observation",
          title: 'Contribution to Observation',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/collaboration_observation/";
            },},{id: "projects-spatially-resolved-dust-attenuation-curves",
          title: 'Spatially resolved dust attenuation curves',
          description: "Using FirstLight simulations",
          section: "Projects",handler: () => {
              window.location.href = "/projects/dust_attenuation_curve/";
            },},{id: "projects-origins-of-luminous-uv-emissions-from-the-ﬁrst-galaxies-at-z-15-10",
          title: 'Origins of luminous UV emissions from the ﬁrst galaxies at z = 15...',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/dusty_outflow/";
            },},{id: "projects-the-supersonic-project",
          title: 'The Supersonic Project',
          description: "Collaboration with UCLA group",
          section: "Projects",handler: () => {
              window.location.href = "/projects/supersonic_project/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%79%75%72%69%6E%61.%6E%61%6B%61%7A%61%74%6F@%70%68%79%73.%73.%75-%74%6F%6B%79%6F.%61%63.%6A%70", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/yurinanakazato0207", "_blank");
        },
      },{
        id: 'social-orcid',
        title: 'ORCID',
        section: 'Socials',
        handler: () => {
          window.open("https://orcid.org/0000-0002-0984-7713", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
