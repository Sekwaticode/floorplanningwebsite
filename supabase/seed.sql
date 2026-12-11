-- Initial website content (generated from lib/content.ts and lib/site.ts).
-- Run once, after the migration. Re-running inserts duplicates.

insert into public.site_settings (id, name, tagline, email, phone, whatsapp) values
  (1, 'Surface Company', 'Specialist Flooring & Surface Solutions', 'info@example.com', '+27 00 000 0000', '27000000000');

insert into public.social_links (label, href, sort_order) values
  ('Facebook', '#todo-facebook-url', 10),
  ('LinkedIn', '#todo-linkedin-url', 20),
  ('Instagram', '#todo-instagram-url', 30);

insert into public.page_headers (slug, eyebrow, title, intro, surface, image, image_alt, sort_order) values
  ('about', 'About', 'Flooring specialists, start to finish.', 'Technical expertise, quality materials, professional surface preparation and skilled installation, combined to deliver floors built for long-term performance.', 'sealed', '/images/about-image.jpeg', 'Installer spreading a fresh grey floor coating with a squeegee', 10),
  ('services', 'Services', 'Every surface, the right system.', 'From seamless epoxy to terrazzo and polished concrete, we install, repair and maintain floors that are built to perform.', 'metallic', '/images/services-image.jpg', 'Terrazzo sample tiles in a range of colours and aggregates', 20),
  ('industries', 'Industries', 'Floors for the way you work.', 'Every environment puts different demands on a floor. We specify systems for the traffic, chemicals, hygiene and finish each space needs.', 'epoxy', '/images/services-pu_flooring.jpeg', 'Seamless matte PU floor in a bright open-plan living room', 30),
  ('contact', 'Contact', 'Let''s talk floors.', 'Request a site assessment or quote. We''ll look at the existing surface, discuss your requirements and recommend the right solution.', 'terrazzo', '/images/contact-image.jpg', 'Bright room with a seamless white floor and floor-to-ceiling windows', 40);

insert into public.services (title, description, tags, surface, image, sort_order) values
  ('Epoxy & Resin Flooring', 'Durable, seamless and chemical-resistant flooring systems.', array['Seamless', 'Chemical-resistant', 'Durable']::text[], 'epoxy', '/images/services-epoxy.jpg', 10),
  ('PU Flooring', 'High-performance solutions for demanding commercial and industrial environments.', array['High-performance', 'Commercial', 'Industrial']::text[], 'pu', '/images/services-pu_flooring.jpeg', 20),
  ('Polished Concrete', 'Durable, low-maintenance and modern finishes.', array['Low-maintenance', 'Modern finish']::text[], 'concrete', '/images/services-polished_concrete.jpg', 30),
  ('Specialised Floor Sealing', 'Protective sealing for concrete, stone and other surfaces.', array['Concrete', 'Stone', 'Protection']::text[], 'sealed', '/images/services-floor_sealing.jpg', 40),
  ('Decorative Flooring', 'Premium finishes designed to enhance commercial and residential spaces.', array['Commercial', 'Residential', 'Premium']::text[], 'metallic', '/images/services-decorative_flooring.png', 50),
  ('Terrazzo & Surface Finishing', 'High-quality decorative and architectural flooring.', array['Decorative', 'Architectural']::text[], 'terrazzo', '/images/services-Terrazzo.jpg', 60),
  ('Floor Repairs & Refurbishment', 'Restoring damaged and worn surfaces.', array['Repairs', 'Restoration']::text[], 'repair', '/images/services-floor_repairs.jpg', 70),
  ('Maintenance & Re-sealing', 'Helping clients extend the life and appearance of their floors.', array['Longevity', 'Appearance']::text[], 'reseal', '/images/services-resealing.jpg', 80);

insert into public.company_values (title, detail, sort_order) values
  ('Quality', 'Quality materials and skilled installation, specified for each floor''s performance requirements.', 10),
  ('Safety', 'Safe working practices on site, and finishes chosen for the safety needs of the space.', 20),
  ('Professionalism', 'Clear communication and a tidy, well-managed site from assessment to handover.', 30),
  ('Reliability', 'Floors built for long-term performance, backed by maintenance and re-sealing.', 40),
  ('Technical Excellence', 'Proper surface preparation and the right system for the job, every time.', 50);

insert into public.industries (name, sort_order) values
  ('Industrial & Manufacturing', 10),
  ('Warehouses & Logistics', 20),
  ('Hotels & Hospitality', 30),
  ('Healthcare Facilities', 40),
  ('Offices & Commercial Buildings', 50),
  ('Retail & Shopping Centres', 60),
  ('Schools & Institutions', 70),
  ('Residential Properties', 80);

insert into public.process_steps (step, title, text, surface, sort_order) values
  ('Step 01', 'Assess the surface', 'We assess the existing surface and the conditions it has to perform in, so the system we specify suits the space.', 'repair', 10),
  ('Step 02', 'Identify the system', 'We identify the appropriate flooring system for the project''s performance requirements, whether that''s chemical resistance, heavy traffic or a decorative finish.', 'concrete', 20),
  ('Step 03', 'Prepare the substrate', 'A successful flooring system starts with proper preparation. We prepare the substrate correctly before any coating goes down.', 'sealed', 30),
  ('Step 04', 'Apply the final finish', 'We apply the required coating or finish according to the project''s performance requirements, built for long-term performance.', 'epoxy', 40);

insert into public.faqs (question, answer, sort_order) values
  ('Which flooring system is right for my space?', 'It depends on how the floor will be used: traffic, chemicals, hygiene requirements and the look you want. We assess the surface and recommend the system that fits the project''s performance requirements.', 10),
  ('Why is surface preparation so important?', 'A flooring system is only as good as the surface beneath it. Correct substrate preparation helps the coating or finish bond properly and perform over the long term.', 20),
  ('Can you repair or refurbish an existing floor?', 'Yes. We restore damaged and worn surfaces, and offer maintenance and re-sealing to extend the life and appearance of existing floors.', 30),
  ('Do you work on residential properties?', 'Yes. Alongside commercial, industrial, hospitality, healthcare and retail projects, we install decorative and protective flooring for residential properties.', 40),
  ('How do I get a quote?', 'Get in touch to request a site assessment. We''ll look at the existing surface, discuss your requirements and provide a quote for the right flooring solution.', 50);

insert into public.testimonials (name, role, company, content, rating, avatar, sort_order) values
  ('Client Name', 'Facilities Manager', 'Client Company', 'Sample testimonial: what the client needed, how the project went and how the new floor is performing.', 5, null, 10),
  ('Client Name', 'Operations Manager', 'Client Company', 'Sample testimonial: replace with a real quote about an epoxy, PU or polished concrete project.', 5, null, 20),
  ('Client Name', 'Property Owner', 'Residential Project', 'Sample testimonial: replace with a real quote about a repair, refurbishment or re-sealing job.', 5, null, 30);

insert into public.projects (title, description, service, location, before_image, after_image, alt, sort_order) values
  ('Parquet to Metallic Marble Epoxy', 'Lifted, water-damaged parquet was stripped back, the screed repaired and levelled, then finished in a high-gloss metallic epoxy with gold veining.', 'Decorative Flooring', 'Residential hallway', '/images/project_A-before.jpg', '/images/project_A-after.jpg', 'Hallway floor', 10),
  ('Bare Concrete to Flake Epoxy', 'A stained, unsealed concrete entrance was ground, primed and coated in a seamless flake epoxy system that''s easy to clean and built for foot traffic.', 'Epoxy & Resin Flooring', 'Home entrance', '/images/project_B_before.jpg', '/images/Project_B_After.jpg', 'Entrance floor by the front door', 20);
