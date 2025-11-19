import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useLocation, useParams, useNavigate } from 'react-router-dom';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import Select from 'react-select';
import { Container, Card, Button } from 'react-bootstrap';

declare var process: {
  env: {
    [key: string]: string | undefined;
  };
};

declare global {
  interface Window {
    Razorpay: any;
  }
}

const fieldMap: { [key: string]: string[] } = {
  Premium: ['name', 'address', 'phone', 'email', 'location', 'image', 'social', 'website'],
  Diamond: ['name', 'address', 'phone', 'email', 'location', 'image', 'social', 'website'],
  Platinium: ['name', 'address', 'phone', 'email', 'location', 'image', 'social'],
  Gold: ['name', 'address', 'phone', 'email', 'location', 'image'],
  Silver: ['name', 'address', 'phone'],
  Classic: ['name', 'address']
};

const validationSchemaMap: any = {
  name: Yup.string().required('Name is required'),
  address: Yup.string().required('Address is required'),
  phone: Yup.string().required('Phone number is required'),
  email: Yup.string().email('Invalid email').required('Email is required'),
  location: Yup.string().required('Location is required'),
  image: Yup.mixed().required('Image is required'),
  social: Yup.object().shape({
    facebook: Yup.string().url('Invalid URL').nullable(),
    instagram: Yup.string().url('Invalid URL').nullable(),
    linkedin: Yup.string().url('Invalid URL').nullable(),
    threads: Yup.string().url('Invalid URL').nullable(),
  }),
  customerName: Yup.string().required('Customer name is required'),
  membership: Yup.string().required('Membership type is required'),
  category: Yup.string().required('Category is required'),
  subcategory: Yup.array().min(1, 'Select at least one subcategory')
};

const PlanForm = () => {
  const { planName } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const plan = location.state || { name: planName || '' };
  const fields = fieldMap[plan.name] || [];

  const [categoriesList, setCategoriesList] = useState<any[]>([]);
  const [subcategoriesList, setSubcategoriesList] = useState<any[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('');

  const initialValues: any = {
    category: '',
    subcategory: [],
    name: '',
    address: '',
    phone: '',
    email: '',
    location: '',
    image: null,
    social: {
      facebook: '',
      instagram: '',
      linkedin: '',
      threads: ''
    },
    customerName: '',
    membership: ''
  };

  const validationFields: any = {
    category: validationSchemaMap.category,
    subcategory: validationSchemaMap.subcategory
  };

  fields.forEach(f => {
    validationFields[f] = validationSchemaMap[f];
  });

  validationFields.customerName = validationSchemaMap.customerName;

  const validationSchema = Yup.object().shape(validationFields);
  const fetchCategories = async () => {
    try {
      const res = await axios.get(`${process.env.REACT_APP_Api}/api/admin/category/getcategory`);
      setCategoriesList(res.data.data || []);
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };
  useEffect(() => {
    fetchCategories();
  }, []);

  const calculateAmountBasedOnPlan = (planName: string) => {
    switch (planName) {
      case 'Premium': return 40 * 365;
      case 'Diamond': return 35 * 365;
      case 'Platinium': return 25 * 365;
      case 'Gold': return 15 * 365;
      case 'Silver': return 5 * 365;
      case 'Classic': return 2 * 365;
      default: return 1 * 365 * 100;
    }
  };

const handleFormSubmit = async (values: any) => {
  console.log('Form submission without payment');
  try {
    // ================= COMMENTED PAYMENT GATEWAY CODE =================
    /*
    const orderRes = await axios.post(`${process.env.REACT_APP_Api}/api/payment/create-order`, {
      amount: calculateAmountBasedOnPlan(plan.name)
    });
    const { orderId, amount, currency } = orderRes.data;

    const options = {
      key: process.env.REACT_APP_RAZORPAY_KEY_ID,
      amount,
      currency,
      order_id: orderId,
      name: 'Gujarat essential goods',
      description: `Payment for ${plan.name} plan`,
      handler: async function (response: any) {
        // payment verification code here...
      },
      theme: { color: "#FF8C00" },
    };
    const rzp = new window.Razorpay(options);
    rzp.open();
    */

    // ================= DIRECT LISTING CREATION =================
    const formData = new FormData();
    for (let key in values) {
      if (key === 'social') {
        formData.append('social', JSON.stringify(values.social));
      } else if (key === 'image' && values.image instanceof File) {
        formData.append('image', values.image);
      } else if (Array.isArray(values[key])) {
        formData.append(key, JSON.stringify(values[key]));
      } else {
        formData.append(key, values[key]);
      }
    }

    formData.append('plan', plan.name);
    formData.append('userId', localStorage.getItem('id') || '');
    formData.append('userName', localStorage.getItem('userName') || '');
    formData.append('userEmail', localStorage.getItem('userEmail') || '');

    const listingRes = await axios.post(
      `${process.env.REACT_APP_Api}/api/listing/add-listing`,
      formData,
      { headers: { 'Content-Type': 'multipart/form-data' } }
    );

    alert('Listing created successfully!');
    console.log('Listing response:', listingRes.data);
    navigate(`/alllisting`);

  } catch (error) {
    console.error('Error creating listing:', error);
    alert('Failed to create listing. Please try again.');
  }
};


  return (
    <Container className="my-5">
      <Card className="p-4 shadow" style={{ backgroundColor: '#fff7f0', borderColor: '#FF8C00' }}>
        <h3 style={{ color: '#57252D' }}>Fill Details for {plan.name} Plan</h3>
        <Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={handleFormSubmit}>
          {({ setFieldValue, values }) => (
            <Form>
              <div className="mb-3">
                <label>Customer Name</label>
                <Field name="customerName" className="form-control" />
                <ErrorMessage name="customerName" component="div" className="text-danger" />
              </div>

              <div className="mb-3">
                <label>Category</label>
                <Field
                  as="select"
                  name="category"
                  className="form-select"
                  onChange={(e: React.ChangeEvent<HTMLSelectElement>) => {
                    const selected = e.target.value;
                    setSelectedCategory(selected);
                    setFieldValue('category', selected);
                    setFieldValue('subcategory', []);
                    const found = categoriesList.find(cat => cat.categoryname === selected);
                    if (found) {
                      setSubcategoriesList(found.subcategory || []);
                    } else {
                      setSubcategoriesList([]); // clear in case no match
                    }
                    setSubcategoriesList(found?.subcategory || []);
                  }}
                >
                  <option value="">Select Category</option>
                  {categoriesList.map(cat => (
                    <option key={cat._id} value={cat.categoryname}>{cat.categoryname}</option>
                  ))}
                </Field>
                <ErrorMessage name="category" component="div" className="text-danger" />
              </div>

              {subcategoriesList.length > 0 && (
                <div className="mb-3">
                  <label>Subcategories</label>
                  <Select
                    isMulti
                    isSearchable
                    name="subcategory"
                    className="basic-multi-select"
                    classNamePrefix="select"
                    options={subcategoriesList.map((sub: string) => ({
                      label: sub,
                      value: sub
                    }))}
                    value={values.subcategory.map((sub: string) => ({ label: sub, value: sub }))}
                    onChange={(selectedOptions: any) => {
                      setFieldValue('subcategory', selectedOptions.map((opt: any) => opt.value));
                    }}
                  />

                  <ErrorMessage name="subcategory" component="div" className="text-danger" />
                </div>
              )}

              {fields.includes('name') && (
                <div className="mb-3">
                  <label>Store Name</label>
                  <Field name="name" className="form-control" />
                  <ErrorMessage name="name" component="div" className="text-danger" />
                </div>
              )}

              {fields.includes('address') && (
                <div className="mb-3">
                  <label>Store Address</label>
                  <Field name="address" className="form-control" />
                  <ErrorMessage name="address" component="div" className="text-danger" />
                </div>
              )}

              {fields.includes('phone') && (
                <div className="mb-3">
                  <label>Mobile Number</label>
                  <Field name="phone" className="form-control" />
                  <ErrorMessage name="phone" component="div" className="text-danger" />
                </div>
              )}

              {fields.includes('email') && (
                <div className="mb-3">
                  <label>Email</label>
                  <Field name="email" type="email" className="form-control" />
                  <ErrorMessage name="email" component="div" className="text-danger" />
                </div>
              )}

              {fields.includes('location') && (
                <div className="mb-3">
                  <label>Location</label>
                  <Field name="location" className="form-control" />
                  <ErrorMessage name="location" component="div" className="text-danger" />
                </div>
              )}

              {fields.includes('image') && (
                <div className="mb-3">
                  <label>Store Image</label>
                  <input
                    name="image"
                    type="file"
                    className="form-control"
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                      if (e.currentTarget.files && e.currentTarget.files[0]) {
                        setFieldValue('image', e.currentTarget.files[0]);
                      } else {
                        setFieldValue('image', null);
                      }
                    }}
                  />
                  <ErrorMessage name="image" component="div" className="text-danger" />
                  {values.image && typeof values.image !== 'string' && (
                    <img
                      src={URL.createObjectURL(values.image)}
                      alt="preview"
                      style={{ marginTop: '10px', maxWidth: '200px', borderRadius: '5px' }}
                    />
                  )}
                </div>
              )}

              {fields.includes('social') && (
                <div className="mb-3">
                  <label>Social Media Handles (URLs)</label>
                  <Field name="social.facebook" type="url" placeholder="Facebook URL" className="form-control mb-2" />
                  <ErrorMessage name="social.facebook" component="div" className="text-danger" />
                  <Field name="social.instagram" type="url" placeholder="Instagram URL" className="form-control mb-2" />
                  <ErrorMessage name="social.instagram" component="div" className="text-danger" />
                  <Field name="social.linkedin" type="url" placeholder="LinkedIn URL" className="form-control mb-2" />
                  <ErrorMessage name="social.linkedin" component="div" className="text-danger" />
                  <Field name="social.threads" type="url" placeholder="Threads URL" className="form-control mb-2" />
                  <ErrorMessage name="social.threads" component="div" className="text-danger" />
                </div>
              )}

              <Button type="submit" variant="warning" className="mt-3">Submit</Button>
            </Form>
          )}
        </Formik>
      </Card>
    </Container>
  );
};

export default PlanForm;
