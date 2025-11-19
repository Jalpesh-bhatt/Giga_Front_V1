const fieldMap: { [key: string]: string[] } = {
  Premium: ['name', 'address', 'phone', 'email', 'location', 'image', 'social', 'website', 'membership'],
  Dimond: ['name', 'address', 'phone', 'email', 'location', 'image', 'social', 'website'],
  Platinium: ['name', 'address', 'phone', 'email', 'location', 'image', 'social'],
  Gold: ['name', 'address', 'phone', 'email', 'location', 'image'],
  Silver: ['name', 'address', 'phone'],
  Classic: ['name', 'address']
};

export default fieldMap;
