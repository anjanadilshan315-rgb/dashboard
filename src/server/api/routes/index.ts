import { Router } from 'express';
import { authenticateStaff } from '../common/middlewares/authenticate';



import { staffAuthRouter } from '../modules/auth/staff-auth.routes';
import { customerAdminRouter } from '../modules/customers/customer.routes';
import { dashboardRouter } from '../modules/dashboard/dashboard.routes';

import { healthRouter } from '../modules/health/health.routes';
import { adminInvitationRouter } from '../modules/invitations/invitation.routes';
import { adminMessageRouter } from '../modules/messages/message.routes';
import { permissionsRouter, staffRouter } from '../modules/staff/staff.routes';
import { adminTemplateRouter } from '../modules/templates/template.routes';
import { studioRouter } from '../modules/studios/studio.routes';


export const apiRouter = Router();
apiRouter.use('/health', healthRouter);
// ---- Sales team dashboard ---------------------------------------------------------
apiRouter.use('/admin/auth', staffAuthRouter);

const adminRouter = Router();
adminRouter.use(authenticateStaff);
adminRouter.use('/dashboard', dashboardRouter);
adminRouter.use('/staff', staffRouter);
adminRouter.use('/permissions', permissionsRouter);
adminRouter.use('/customers', customerAdminRouter);
adminRouter.use('/invitations', adminInvitationRouter);
adminRouter.use('/templates', adminTemplateRouter);
adminRouter.use('/studios', studioRouter);
adminRouter.use('/messages', adminMessageRouter);
apiRouter.use('/admin', adminRouter);
