-- Core seed data for standalone SDK tests

INSERT INTO app_plan (id, name, description)
VALUES ('lite', 'Lite', 'Default app plan')
ON CONFLICT (id) DO NOTHING;

INSERT INTO currency (id, label, unit, name, minor_units)
VALUES ('TWD', 'NTD', '$', 'New Taiwan Dollar', 0)
ON CONFLICT (id) DO NOTHING;

INSERT INTO invoice_gateway (id, name)
VALUES ('00000000-0000-0000-0000-000000000001', 'ezpay')
ON CONFLICT (id) DO NOTHING;

INSERT INTO app (id, name, title, description, symbol, app_plan_id)
VALUES ('app-sdk', 'SDK App', 'SDK App', 'Seed app for sdk integration tests', 'SDK', 'lite')
ON CONFLICT (id) DO NOTHING;

INSERT INTO member (id, app_id, name, email, username, passhash, role, metadata, is_business)
VALUES (
  'member-sdk',
  'app-sdk',
  'SDK Member',
  'sdk-user@example.com',
  'sdk-user',
  'hashed-password',
  'general-member',
  '{}'::jsonb,
  false
)
ON CONFLICT (id) DO NOTHING;

INSERT INTO product (id, type, target, sku, coin_back)
VALUES ('ProgramPlan_00000000-0000-0000-0000-000000000001', 'ProgramPlan', '00000000-0000-0000-0000-000000000001', 'SDK-PRODUCT-1', 0)
ON CONFLICT (id) DO NOTHING;

INSERT INTO coupon_plan (id, type, amount, title, description)
VALUES ('00000000-0000-0000-0000-000000000101', 1, 100, 'SDK Coupon Plan', 'coupon plan for sdk integration test')
ON CONFLICT (id) DO NOTHING;

INSERT INTO coupon_code (id, coupon_plan_id, code, count, app_id, remaining)
VALUES (
  '00000000-0000-0000-0000-000000000102',
  '00000000-0000-0000-0000-000000000101',
  'WELCOME100',
  100,
  'app-sdk',
  100
)
ON CONFLICT (id) DO NOTHING;

INSERT INTO voucher_plan (id, title, description, app_id, product_quantity_limit)
VALUES (
  '00000000-0000-0000-0000-000000000201',
  'SDK Voucher Plan',
  'voucher plan for sdk integration test',
  'app-sdk',
  1
)
ON CONFLICT (id) DO NOTHING;

INSERT INTO voucher_code (id, voucher_plan_id, code, count, remaining)
VALUES (
  '00000000-0000-0000-0000-000000000202',
  '00000000-0000-0000-0000-000000000201',
  'NEWYEAR',
  100,
  100
)
ON CONFLICT (id) DO NOTHING;
