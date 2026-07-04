import ImageKit from '@imagekit/nodejs';

const imageKit = new ImageKit({
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY || 'private_K20sIeSWctJuLXCwoGEw9idq8jE='
});


export default imageKit;