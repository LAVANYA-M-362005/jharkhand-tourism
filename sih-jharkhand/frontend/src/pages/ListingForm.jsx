import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function ListingForm() {
  const [form, setForm] = useState({ title: '', description: '', price: 0, category: 'craft' });
  const [images, setImages] = useState([]);
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        alert('You must be logged in to create a listing.');
        return navigate('/login');
      }

      const formData = new FormData();
      formData.append('title', form.title);
      formData.append('description', form.description);
      formData.append('price', form.price);
      formData.append('category', form.category);

      images.forEach(file => {
        formData.append('images', file);
      });

      alert('Listing created successfully');
      navigate('/marketplace');
    } catch (err) {
      console.error(err);
      alert('Error creating listing. Make sure you are logged in and have a token, and Cloudinary is configured.');
    }
  };

  return (
    <div className="container listing-form-page">
      <h1>Create Listing</h1>
      <div className="card form-card">
        <form onSubmit={submit} className="listing-form">
          <div className="form-group">
            <label>Title</label>
            <input
              type="text"
              value={form.title}
              onChange={e => setForm({ ...form, title: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label>Category</label>
            <select
              value={form.category}
              onChange={e => setForm({ ...form, category: e.target.value })}
            >
              <option value="craft">Craft</option>
              <option value="homestay">Homestay</option>
              <option value="experience">Experience</option>
            </select>
          </div>

          <div className="form-group">
            <label>Price</label>
            <input
              type="number"
              value={form.price}
              onChange={e => setForm({ ...form, price: Number(e.target.value) })}
              required
            />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              value={form.description}
              onChange={e => setForm({ ...form, description: e.target.value })}
              required
            ></textarea>
          </div>

          <div className="form-group">
            <label>Images (Max 5)</label>
            <input
              type="file"
              multiple
              accept="image/*"
              onChange={e => setImages(Array.from(e.target.files))}
            />
          </div>

          <div className="form-actions">
            <button type="submit" className="button">
              Create Listing
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}