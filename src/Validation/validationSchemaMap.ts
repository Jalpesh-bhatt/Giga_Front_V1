import * as Yup from 'yup';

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
    threads: Yup.string().url('Invalid URL').nullable()
  }),
  website: Yup.string().url('Invalid Website URL').required('Website is required'),
  membership: Yup.string().required('Membership type is required'),
  category: Yup.string().required('Category is required'),
  subcategory: Yup.string().required('Subcategory is required')
};

export default validationSchemaMap;
