import express from 'express';
import path from 'node:path';
import { errorMiddleware } from '@/middleware/error.middleware';
import usersRoute from '@/routes/users.route';
import categoriesRoute from '@/routes/categories.route';
import documentsRoute from '@/routes/documents.route';
import companiesRoute from '@/routes/companies.route';
import jobsRoute from '@/routes/jobs.route';
import applicationsRoute from '@/routes/applications.route';
import bookmarksRoute from '@/routes/bookmarks.route';
import authenticationRoute from '@/routes/authentication.route';
import profileRoute from '@/routes/profile.route';

const app = express();

app.use(express.json());

// Serve uploaded files statically at /uploads
app.use('/uploads', express.static(path.resolve(process.cwd(), 'uploads')));

app.get('/health', (_req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.use('/users', usersRoute);
app.use('/categories', categoriesRoute);
app.use('/documents', documentsRoute);
app.use('/companies', companiesRoute);
app.use('/jobs', jobsRoute);
app.use('/applications', applicationsRoute);
app.use('/bookmarks', bookmarksRoute);
app.use('/authentication', authenticationRoute);
app.use('/authentications', authenticationRoute);
app.use('/profile', profileRoute);

app.use(errorMiddleware);

export default app;
