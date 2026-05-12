function getQueryVariable(variable) {
  const query = window.location.search.substring(1);
  const vars = query.split('&');
  for (let i = 0; i < vars.length; i += 1) {
    const pair = vars[i].split('=');
    if (decodeURIComponent(pair[0]) === variable) {
      return decodeURIComponent(pair[1].replace(/\+/g, ' '));
    }
  }
  return null;
}

function renderServiceDetail() {
  const slug = getQueryVariable('service');
  const service = window.massageServices.find((item) => item.slug === slug);
  const titleEl = document.querySelector('.detail-title');
  const imageEl = document.querySelector('.detail-image img');
  const excerptEl = document.querySelector('.detail-excerpt');
  const descriptionEl = document.querySelector('.detail-description');
  const benefitsEl = document.querySelector('.detail-benefits');
  const pricingEl = document.querySelector('.detail-pricing');
  const expectEl = document.querySelector('.detail-expect');
  const idealEl = document.querySelector('.detail-ideal');
  const pageTitle = document.querySelector('title');

  if (!service) {
    titleEl.textContent = 'Service Not Found';
    excerptEl.textContent = 'Please return to the services page and choose a massage from the menu.';
    descriptionEl.textContent = '';
    pricingEl.innerHTML = '<li>Invalid service selection.</li>';
    expectEl.innerHTML = '';
    idealEl.innerHTML = '';
    return;
  }

  pageTitle.textContent = `${service.name} | Massage Malish`;
  titleEl.textContent = service.name;
  imageEl.src = service.image;
  imageEl.alt = service.name;
  excerptEl.textContent = service.excerpt;
  descriptionEl.textContent = service.details;

  benefitsEl.innerHTML = service.benefits.map((item) => `<li>${item}</li>`).join('');
  pricingEl.innerHTML = service.pricing
    .map((entry) => `<li><strong>${entry.duration}</strong> — ${entry.price}</li>`)
    .join('');
  expectEl.innerHTML = (service.whatToExpect || []).map((item) => `<li>${item}</li>`).join('');
  idealEl.innerHTML = (service.idealFor || []).map((item) => `<li>${item}</li>`).join('');
}

window.addEventListener('DOMContentLoaded', renderServiceDetail);
