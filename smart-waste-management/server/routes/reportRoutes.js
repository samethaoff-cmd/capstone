import express from 'express';
import WasteReport from '../models/WasteReport.js';
import { protect, adminOnly } from '../middleware/auth.js';

const router = express.Router();
router.use(protect);

// Admin sees every report; a normal user sees only their own reports.
router.get('/', async (req, res) => {
  try {
    const filter = req.user.role === 'admin' ? {} : { reportedBy: req.user._id };
    if (req.user.role === 'admin' && req.query.status && req.query.status !== 'All') filter.status = req.query.status;
    const reports = await WasteReport.find(filter).populate('reportedBy', 'name email').sort({ reportedAt: -1 });
    res.json(reports);
  } catch (error) { res.status(500).json({ message: error.message }); }
});

router.post('/', async (req, res) => {
  try {
    const { area, landmark, description, wasteType } = req.body;
    if (!area || !landmark || !description || !wasteType) return res.status(400).json({ message: 'Please complete all fields.' });
    if (description.trim().length < 10) return res.status(400).json({ message: 'Description must be at least 10 characters.' });
    const report = await WasteReport.create({ area, landmark, description, wasteType, reportedBy: req.user._id });
    res.status(201).json(report);
  } catch (error) { res.status(400).json({ message: error.message }); }
});

router.put('/:id', async (req, res) => {
  try {
    const report = await WasteReport.findById(req.params.id);
    if (!report) return res.status(404).json({ message: 'Report not found.' });
    if (req.user.role === 'admin') return res.status(403).json({ message: 'Admins update status using the status endpoint.' });
    if (String(report.reportedBy) !== String(req.user._id)) return res.status(403).json({ message: 'You can edit only your own reports.' });
    if (report.status !== 'Reported') return res.status(400).json({ message: 'Only reports with Reported status can be edited.' });
    const allowed = ['area', 'landmark', 'description', 'wasteType'];
    allowed.forEach((key) => { if (req.body[key] !== undefined) report[key] = req.body[key]; });
    await report.save();
    res.json(report);
  } catch (error) { res.status(400).json({ message: error.message }); }
});

router.patch('/:id/status', adminOnly, async (req, res) => {
  try {
    const { status } = req.body;
    if (!['Reported', 'In Progress', 'Collected'].includes(status)) return res.status(400).json({ message: 'Invalid status.' });
    const report = await WasteReport.findById(req.params.id);
    if (!report) return res.status(404).json({ message: 'Report not found.' });
    const allowedNext = { Reported: 'In Progress', 'In Progress': 'Collected', Collected: null };
    if (status !== report.status && status !== allowedNext[report.status]) return res.status(400).json({ message: 'Status must move from Reported to In Progress to Collected.' });
    report.status = status;
    await report.save();
    res.json(report);
  } catch (error) { res.status(400).json({ message: error.message }); }
});

router.delete('/:id', async (req, res) => {
  try {
    const report = await WasteReport.findById(req.params.id);
    if (!report) return res.status(404).json({ message: 'Report not found.' });
    if (req.user.role !== 'admin') {
      if (String(report.reportedBy) !== String(req.user._id)) return res.status(403).json({ message: 'You can delete only your own reports.' });
      if (report.status !== 'Reported') return res.status(400).json({ message: 'Only reports with Reported status can be deleted.' });
    }
    await report.deleteOne();
    res.json({ message: 'Report deleted successfully.' });
  } catch (error) { res.status(500).json({ message: error.message }); }
});

router.get('/summary/counts', adminOnly, async (req, res) => {
  try {
    const counts = await WasteReport.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]);
    const result = { Reported: 0, 'In Progress': 0, Collected: 0 };
    counts.forEach((item) => { result[item._id] = item.count; });
    res.json(result);
  } catch (error) { res.status(500).json({ message: error.message }); }
});
export default router;
