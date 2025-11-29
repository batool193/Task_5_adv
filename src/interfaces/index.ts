export interface Input {
  type: string,
  name: string,
  value?: string,
  placeholder?: string,
  label?: string,
  col?: 6 | 12
}

export interface FormProps<T> {
   title: string;
  description: string;
  inputs: Array<Input>;
   dataHandle: (data: T) => void;
  submit: string;
  tolink: string;
  link: string;
}

export interface LoginInterface {
  email: string,
  password: string
}
export interface RegisterInterface extends LoginInterface {
  first_name: string,
  last_name: string,
  password_confirmation: string,
  profile_image: File | null
}
export interface SidebarProps {
  user_name: string | null;
  image: string | null;
}
export interface Item{
  id: number,
  name: string,
  price: string,
  image_url: string,
  created_at: string,
  updated_at: string
}
export interface AddItem{
  name: string,
  price: string,
  image:  File | null
}