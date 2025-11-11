-- Allow anyone to create notifications and locations without authentication
-- This is appropriate for a public campus information system

-- Update notifications policies
DROP POLICY IF EXISTS "Authenticated users can manage notifications" ON notifications;

CREATE POLICY "Anyone can insert notifications"
  ON notifications
  FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Anyone can update notifications"
  ON notifications
  FOR UPDATE
  USING (true);

CREATE POLICY "Anyone can delete notifications"
  ON notifications
  FOR DELETE
  USING (true);

-- Update locations policies  
DROP POLICY IF EXISTS "Authenticated users can manage locations" ON locations;

CREATE POLICY "Anyone can insert locations"
  ON locations
  FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Anyone can update locations"
  ON locations
  FOR UPDATE
  USING (true);

CREATE POLICY "Anyone can delete locations"
  ON locations
  FOR DELETE
  USING (true);