export interface ClientIdentityModel {
  id: number;
  firstName: string;
  lastName: string;
  ClientAddress: ClientAddress;
  ClientContact: Clientcontact;
}

export interface ClientAddress {
  id: number;
  street: string;
  city: string;
  state: string;
  zipCode: string;
}

export interface Clientcontact {
  id: number;
  email: string;
  phone: string;
}
