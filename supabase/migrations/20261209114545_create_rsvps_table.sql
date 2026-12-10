/*
# Create wedding RSVP table (single-tenant, public invitation)

1. New Tables
- `rsvps`
  - `id` (uuid, primary key)
  - `guest_name` (text, not null)
  - `guest_count` (integer, not null, default 1)
  - `attending` (boolean, not null, default true)
  - `message` (text, optional)
  - `created_at` (timestamptz, defaults to now)
2. Security
- Enable RLS on `rsvps`.
- Grant SELECT and INSERT to `anon` + `authenticated` (this is a public wedding
  invitation with no sign-in; guests may submit RSVPs and see the wishes wall).
- Four separate policies, one per verb; SELECT and INSERT intentionally public
  because guests do not sign in. No UPDATE/DELETE policies: guests cannot alter
  or remove each other's wishes.
*/

CREATE TABLE IF NOT EXISTS rsvps (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  guest_name text NOT NULL,
  guest_count integer NOT NULL DEFAULT 1,
  attending boolean NOT NULL DEFAULT true,
  message text,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE rsvps ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT ON rsvps TO anon, authenticated;

DROP POLICY IF EXISTS "Anyone can view rsvps" ON rsvps;
CREATE POLICY "Anyone can view rsvps"
ON rsvps FOR SELECT
TO anon, authenticated
USING (true);

DROP POLICY IF EXISTS "Anyone can submit rsvp" ON rsvps;
CREATE POLICY "Anyone can submit rsvp"
ON rsvps FOR INSERT
TO anon, authenticated
WITH CHECK (true);
