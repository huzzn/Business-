-- Sample data for testing. Paste into the Supabase SQL editor AFTER running 0001_init.sql.
-- Dates are relative to keep statuses meaningful: some overdue, some due soon, some active.

-- Clients
insert into clients (id, business_name, owner_name, phone, email, town, status, plan, monthly_price, date_onboarded, notes) values
  ('11111111-1111-1111-1111-111111111111', 'Sunshine Early Learning', 'Maria Lopez', '617-555-0101', 'maria@sunshine.example', 'Worcester', 'Active', 'Track + Assist', 450, current_date - interval '120 days', 'Two locations, busy in fall.'),
  ('22222222-2222-2222-2222-222222222222', 'Little Acorns Daycare', 'James Carter', '508-555-0144', 'james@acorns.example', 'Framingham', 'Active', 'Track', 250, current_date - interval '60 days', ''),
  ('33333333-3333-3333-3333-333333333333', 'Bright Beginnings', 'Nina Patel', '781-555-0177', 'nina@bright.example', 'Quincy', 'Trial', 'Free Audit', 0, current_date - interval '15 days', 'Evaluating after free audit.');

-- Employees
insert into employees (id, client_id, full_name, role, hire_date) values
  ('aaaaaaa1-0000-0000-0000-000000000001', '11111111-1111-1111-1111-111111111111', 'Sarah Kim', 'Director', current_date - interval '3 years'),
  ('aaaaaaa1-0000-0000-0000-000000000002', '11111111-1111-1111-1111-111111111111', 'Tom Nguyen', 'Lead Teacher', current_date - interval '1 year'),
  ('aaaaaaa1-0000-0000-0000-000000000003', '22222222-2222-2222-2222-222222222222', 'Emily Davis', 'Teacher', current_date - interval '200 days'),
  ('aaaaaaa1-0000-0000-0000-000000000004', '33333333-3333-3333-3333-333333333333', 'Carlos Rivera', 'Director', current_date - interval '5 years');

-- Obligations (mix of overdue / due soon / active / renewed)
insert into obligations (client_id, employee_id, obligation_name, category, issuing_agency, renewal_procedure, renewal_link, last_renewed, expiration_date, renewal_window_days, status_override) values
  ('11111111-1111-1111-1111-111111111111', null, 'EEC Large Group Child Care License', 'License', 'MA Dept of Early Education and Care', 'Submit renewal application via LEAD portal 60 days before expiry.', 'https://www.mass.gov/orgs/department-of-early-education-and-care', current_date - interval '2 years', current_date - interval '10 days', 60, null),
  ('11111111-1111-1111-1111-111111111111', 'aaaaaaa1-0000-0000-0000-000000000001', 'CPR & First Aid Certification', 'Staff Cert', 'American Red Cross', 'Complete recertification course.', 'https://www.redcross.org', current_date - interval '23 months', current_date + interval '25 days', 60, null),
  ('11111111-1111-1111-1111-111111111111', 'aaaaaaa1-0000-0000-0000-000000000002', 'CORI Background Check', 'Background Check', 'MA iCORI', 'Resubmit CORI request through EEC.', 'https://www.mass.gov/icori', current_date - interval '11 months', current_date + interval '40 days', 90, null),
  ('11111111-1111-1111-1111-111111111111', null, 'Fire Safety Inspection', 'Inspection', 'Worcester Fire Dept', 'Schedule annual inspection.', '', current_date - interval '13 months', current_date - interval '30 days', 30, null),
  ('22222222-2222-2222-2222-222222222222', null, 'EEC Small Group License', 'License', 'MA Dept of Early Education and Care', 'Renew via LEAD portal.', 'https://www.mass.gov/orgs/department-of-early-education-and-care', current_date - interval '1 year', current_date + interval '180 days', 60, null),
  ('22222222-2222-2222-2222-222222222222', 'aaaaaaa1-0000-0000-0000-000000000003', 'CPR & First Aid Certification', 'Staff Cert', 'American Heart Association', 'Recertify.', '', current_date - interval '1 year', current_date + interval '300 days', 60, 'Renewed'),
  ('22222222-2222-2222-2222-222222222222', null, 'General Liability Insurance', 'Insurance', 'Local Broker', 'Renew policy with broker.', '', current_date - interval '6 months', current_date + interval '50 days', 45, null),
  ('33333333-3333-3333-3333-333333333333', 'aaaaaaa1-0000-0000-0000-000000000004', 'SORI Background Check', 'Background Check', 'MA SORI', 'Resubmit SORI form.', '', current_date - interval '13 months', current_date - interval '5 days', 90, null),
  ('33333333-3333-3333-3333-333333333333', null, 'Food Service Permit', 'Food', 'Quincy Health Dept', 'Renew food permit annually.', '', current_date - interval '11 months', current_date + interval '20 days', 30, null);
