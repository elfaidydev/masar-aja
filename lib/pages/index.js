// جدول مسارات الصفحات: كل مسار يعيد HTML القالب الخاص به.

import { home } from './home/index.js';
import { work } from './work/index.js';
import { servicesPage } from './services/index.js';
import { about } from './about/index.js';
import { contact } from './contact/index.js';
import { qr } from './qr/index.js';
import { notFound } from './notfound/index.js';

export const routes = {
  '/': home,
  '/work': work,
  '/services': servicesPage,
  '/about': about,
  '/contact': contact,
  '/qr': qr,
  '/404': notFound,
};
