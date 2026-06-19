import express from 'express';
import { createEnquiry } from '../controllers/enquiryController.js';
import { validateEnquiry } from '../middleware/validation.js';

const router = express.Router();

router.post('/enquiry', validateEnquiry, createEnquiry);

export default router;
