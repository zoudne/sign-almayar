export interface SignatureData {
  logo: string | null;
  name: string;
  position: string;
  jobDescription: string;
  phone: string;
  cellPhone: string;
  email: string;
  address: string;
  banner: string | null;
  iconColor: string;
}

export const defaultSignatureData: SignatureData = {
  logo: '/logo.png',
  name: '',
  position: '',
  jobDescription: '',
  phone: '',
  cellPhone: '',
  email: '',
  address: '',
  banner: '/banner.png',
  iconColor: '#333333',
};

