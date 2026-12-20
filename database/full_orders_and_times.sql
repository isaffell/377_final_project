-- add more tables 
ALTER TABLE orders
  ADD COLUMN notes text, 
  ADD COLUMN status TEXT NOT NULL DEFAULT 'pending'
    CHECK (status IN ('pending','completed')),
  ADD COLUMN created_at TIMESTAMPTZ DEFAULT NOW(),
  ADD COLumN completed_at TIMESTAMPTZ;

-- put data in tables!!
INSERT INTO orders(name,drink,temperature,milk,syrup)
VALUES('Izzy','latte','iced','oat milk','vanilla'),
('Becca','latte','iced','2% milk', NULL);

SELECT * FROM orders;
-- it worked!!
-- wrong time zone

-- timezone in maryland time
ALTER DATABASE postgres 
SET TIMEZONE to 'America/New_York';
SELECT * FROM orders;

