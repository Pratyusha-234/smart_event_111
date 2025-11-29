import pool from '../config/db.js';

/**
 * Get all vendors assigned to an event
 */
export const getEventVendors = async (eventId) => {
  const [rows] = await pool.query(
    `SELECT 
      ev.id,
      ev.event_id,
      ev.vendor_id,
      ev.role,
      ev.status,
      ev.assigned_at,
      ev.notes,
      v.name as vendor_name,
      v.service_type,
      v.contact_email,
      v.contact_phone
    FROM event_vendors ev
    INNER JOIN vendors v ON ev.vendor_id = v.id
    WHERE ev.event_id = ?
    ORDER BY ev.assigned_at DESC`,
    [eventId]
  );
  return rows;
};

/**
 * Get all events for a vendor
 */
export const getVendorEvents = async (vendorId) => {
  const [rows] = await pool.query(
    `SELECT 
      ev.id,
      ev.event_id,
      ev.vendor_id,
      ev.role,
      ev.status,
      ev.assigned_at,
      ev.notes,
      e.name as event_name,
      e.type as event_type,
      e.location,
      e.start_date,
      e.end_date,
      e.status as event_status
    FROM event_vendors ev
    INNER JOIN events e ON ev.event_id = e.id
    WHERE ev.vendor_id = ?
    ORDER BY e.start_date DESC`,
    [vendorId]
  );
  return rows;
};

/**
 * Assign a vendor to an event
 */
export const assignVendorToEvent = async (payload) => {
  const { eventId, vendorId, role, status = 'PENDING', notes } = payload;
  
  // Check if vendor is already assigned
  const [existing] = await pool.query(
    'SELECT id FROM event_vendors WHERE event_id = ? AND vendor_id = ?',
    [eventId, vendorId]
  );
  
  if (existing.length > 0) {
    const error = new Error('Vendor is already assigned to this event');
    error.status = 409;
    throw error;
  }
  
  const [result] = await pool.query(
    `INSERT INTO event_vendors (event_id, vendor_id, role, status, notes)
     VALUES (?,?,?,?,?)`,
    [eventId, vendorId, role, status, notes]
  );
  
  return { id: result.insertId, ...payload };
};

/**
 * Update vendor assignment
 */
export const updateEventVendor = async (id, updates) => {
  const fields = [];
  const values = [];
  Object.entries(updates).forEach(([key, value]) => {
    if (value !== undefined) {
      const column = key.replace(/[A-Z]/g, (letter) => `_${letter.toLowerCase()}`);
      fields.push(`${column} = ?`);
      values.push(value);
    }
  });
  
  if (!fields.length) {
    const [rows] = await pool.query(
      'SELECT * FROM event_vendors WHERE id = ?',
      [id]
    );
    return rows[0];
  }
  
  values.push(id);
  await pool.query(
    `UPDATE event_vendors SET ${fields.join(', ')} WHERE id = ?`,
    values
  );
  
  const [rows] = await pool.query(
    'SELECT * FROM event_vendors WHERE id = ?',
    [id]
  );
  return rows[0];
};

/**
 * Remove vendor from event
 */
export const removeVendorFromEvent = async (id) => {
  await pool.query('DELETE FROM event_vendors WHERE id = ?', [id]);
  return { id };
};

/**
 * Remove vendor from event by event_id and vendor_id
 */
export const removeVendorFromEventByIds = async (eventId, vendorId) => {
  await pool.query(
    'DELETE FROM event_vendors WHERE event_id = ? AND vendor_id = ?',
    [eventId, vendorId]
  );
  return { eventId, vendorId };
};

