// Supabase Testimonials Table Model
/*
-- RUN THIS IN SQL EDITOR IF YOU HAVEN'T YET
CREATE TABLE testimonials (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(), -- Ensure this is UUID
  name VARCHAR(255) NOT NULL,
  position VARCHAR(255),
  company VARCHAR(255),
  content TEXT NOT NULL,
  image VARCHAR(500),
  rating INT CHECK (rating >= 1 AND rating <= 5),
  featured BOOLEAN DEFAULT FALSE,
  "order" INT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- IMPORTANT: ENABLE UPDATES/DELETES
ALTER TABLE testimonials DISABLE ROW LEVEL SECURITY;
*/

export const testimonialQueries = {
  async getAll(supabase) {
    const { data, error } = await supabase
      .from('testimonials')
      .select('*')
      .order('order', { ascending: true }) // Sort by custom order first
      .order('created_at', { ascending: false }); // Then by newest
    if (error) throw error;
    return data;
  },

  async getById(supabase, id) {
    const { data, error } = await supabase
      .from('testimonials')
      .select('*')
      .eq('id', id)
      .single();
    
    if (error) throw error;
    return data;
  },

  async getFeatured(supabase) {
    const { data, error } = await supabase
      .from('testimonials')
      .select('*')
      .eq('featured', true)
      .order('order', { ascending: true });
    if (error) throw error;
    return data;
  },

  async create(supabase, testimonialData) {
    // Remove ID if present (let database generate the UUID)
    const { id, created_at, updated_at, ...cleanData } = testimonialData;

    const { data, error } = await supabase
      .from('testimonials')
      .insert([cleanData])
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  async update(supabase, id, updates) {
    
    const { id: _id, created_at, updated_at, ...cleanUpdates } = updates;

    const { data, error } = await supabase
      .from('testimonials')
      .update({
        ...cleanUpdates,
        updated_at: new Date().toISOString()
      })
      .eq('id', id)
      .select()
      .single(); // Will throw error if ID not found
    
    if (error) throw error;
    return data;
  },

  async delete(supabase, id) {
    const { error } = await supabase
      .from('testimonials')
      .delete()
      .eq('id', id);
    
    if (error) throw error;
    return true; // Return true to confirm success
  }
};

export default testimonialQueries;