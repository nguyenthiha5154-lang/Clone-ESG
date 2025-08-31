// lib/api.ts
export const API_URL = process.env.NEXT_PUBLIC_STRAPI_API_URL || 'http://localhost:1337';

async function fetchAPI(path: string, options: RequestInit = {}) {
  const res = await fetch(`${API_URL}/api${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
    },
    // Bạn có thể thêm Authorization nếu dùng token
  });
  if (!res.ok) {
    console.error('API error', res.status, path);
    throw new Error(`Fetch error ${res.status}`);
  }
  return res.json();
}

// Helper build URL ảnh
export function mediaURL(path?: string) {
  if (!path) return '';
  if (path.startsWith('http')) return path;
  return `${API_URL}${path}`;
}

export async function getHomePage() {
  return fetchAPI('/home-page?populate=heroImage,aboutSection.image,highlightServices.icon,highlightProjects.featuredImage');
}

export async function getContactInfo() {
  return fetchAPI('/contact-information');
}

export async function getServices() {
  return fetchAPI('/services?populate=icon&sort=title:asc');
}

export async function getServiceBySlug(slug: string) {
  const q = `/services?filters[slug][$eq]=${slug}&populate=icon,seo.metaImage`;
  const json = await fetchAPI(q);
  return json.data?.[0];
}

export async function getProjects() {
  return fetchAPI('/projects?populate=featuredImage&sort=completionDate:desc');
}

export async function getProjectBySlug(slug: string) {
  const q = `/projects?filters[slug][$eq]=${slug}&populate=featuredImage,gallery,seo.metaImage`;
  const json = await fetchAPI(q);
  return json.data?.[0];
}

export async function getTeamMembers() {
  return fetchAPI('/team-members?populate=photo,socialLinks');
}

export async function getPages() {
  return fetchAPI('/pages?populate=featuredImage,seo.metaImage');
}

export async function getPageBySlug(slug: string) {
  const q = `/pages?filters[slug][$eq]=${slug}&populate=featuredImage,seo.metaImage`;
  const json = await fetchAPI(q);
  return json.data?.[0];
}
```

Thêm `.env.local` ở root frontend:

````env
NEXT_PUBLIC_STRAPI_API_URL=http://localhost:1337
