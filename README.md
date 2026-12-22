# Jacksonville IL Fence

Static rank-and-rent lead generation website for fence installation and repair in Jacksonville, South Jacksonville, and Morgan County, IL. Plain HTML, CSS, and JavaScript: no frameworks, no build step, no external fonts or trackers.

Live preview (GitHub Pages): https://frcb21.github.io/jacksonville-il-fence/

## Pages

| File | Purpose |
|---|---|
| index.html | Home: hero estimate form, spring planning, fence services, 3-step matching, why local quotes matter, cost snapshot, permits, service areas, FAQ |
| wood-privacy-fences.html | Wood privacy and cedar fences |
| vinyl-fencing.html | Vinyl privacy, semi-privacy, and picket fences |
| aluminum-and-chain-link.html | Aluminum, ornamental, and chain-link fencing (pools, pets, backyards) |
| farm-and-ranch-fencing.html | Agricultural, pasture, and split-rail fencing |
| fence-cost-calculator.html | Fence cost guide with interactive linear-foot estimator |
| jacksonville-il-fence-permits.html | Verified City of Jacksonville and South Jacksonville fence permit, height, and location guide |
| service-areas.html | Service areas |
| free-estimate.html | Dedicated estimate request page |
| 404.html | Not-found page (noindex) |
| sitemap.xml, robots.txt | SEO |
| assets/js/config.js | The only file you edit for the form endpoint and phone number |

All internal links are relative, so the site works both at the GitHub Pages project URL (/jacksonville-il-fence/) and at the root of a custom domain.

The site describes itself as a local project-matching and free estimate service, not a fence contractor. It has no reviews, ratings, testimonials, street address, or license numbers.

## Setup

### 1. Turn on form notifications (free Formspree)

The forms are not connected yet. Until an endpoint is added, the forms validate but tell the visitor the online form is not connected yet, so no lead is silently lost while pretending to send.

1. Go to https://formspree.io and create a free account.
2. Create a new form (for example "Jacksonville IL Fence") and set the email address where leads should arrive. Use a separate form from other sites so leads stay organized.
3. Copy the form endpoint. It looks like https://formspree.io/f/abcdwxyz
4. Open assets/js/config.js and paste it between the quotes:

   `FORM_ENDPOINT: "https://formspree.io/f/abcdwxyz",`

5. Save and commit. Submit a test request on free-estimate.html and confirm the email arrives (check spam the first time).

Forms are on index, wood-privacy-fences, vinyl-fencing, aluminum-and-chain-link, farm-and-ranch-fencing, and free-estimate.

Web3Forms alternative: set `FORM_ENDPOINT: "https://api.web3forms.com/submit"` and add `<input type="hidden" name="access_key" value="YOUR_KEY">` inside each `<form>`.

### 2. Connect a custom domain

Recommended open domain (checked against the .com registry on Dec 22, 2026): jacksonvilleilfence.com

1. Buy the domain at any registrar.
2. In the registrar's DNS settings, add:
   - Four A records for the root (@): 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
   - One CNAME record for www pointing to frcb21.github.io
3. On GitHub: repository Settings, Pages, Custom domain: enter the domain and Save. GitHub creates a CNAME file.
4. Wait for the DNS check, then tick Enforce HTTPS.
5. Update the absolute URLs (canonical tags, og:url, JSON-LD, sitemap.xml, robots.txt) from https://frcb21.github.io/jacksonville-il-fence/ to the new domain.
6. Add the domain to Google Search Console and Bing Webmaster Tools and submit the sitemap.

Deployment: pushes to main deploy through .github/workflows/pages.yml (GitHub Actions). In repository Settings, Pages, the source should be "GitHub Actions".

### 3. Add a local 217 tracking number later (optional)

```js
PHONE_TEL: "+12175550100",
PHONE_DISPLAY: "(217) 555-0100"
```

Every phone slot on the site automatically switches from "Request your estimate online" to a tap-to-call link.

## Sources used

- City of Jacksonville, Permits & Licenses: https://www.jacksonvilleil.com/services/community_development/permits___licenses.php
- City of Jacksonville, Residential Applications: https://www.jacksonvilleil.com/services/community_development/residential_applications.php
- City of Jacksonville Zoning Ordinance, Article 5, Supplementary Regulations (rev. 7/18/2024): https://www.jacksonvilleil.com/Departments/Community%20Development/Article%205.pdf
- Village of South Jacksonville, Code Compliance: https://southjacksonville-il.gov/g/codes/
- South Jacksonville Code Section 154.058, Fence Regulations: https://codelibrary.amlegal.com/codes/southjacksonvilleil/latest/southjacksonville_il/0-0-0-5079
- MeasureFence, Fence Cost in Illinois (2026): https://measurefence.com/fence-cost/illinois
- HowMuchFence, Farm Fence Cost (2026): https://howmuchfence.com/farm-fence-cost
- FenceCostData, Split Rail Fence Cost (2026): https://fencecostdata.com/costs/split-rail-fence-cost/
