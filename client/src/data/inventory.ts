export interface Corporation {
  id: string;
  name: string;
  state: string;
  dateFiled: string;
  age: number;
  creditScore?: string;
  fundingCapacity: number;
  price: number;
  status: "Available" | "Reserved" | "Sold";
}

export const corporationInventory: Corporation[] = [
  {
    id: "1",
    name: "NEXTTHIRTY NATIONAL VENTURE LLC",
    state: "Mississippi",
    dateFiled: "04/05/2021",
    age: 4.69,
    fundingCapacity: 375000,
    price: 18999,
    status: "Available"
  },
  {
    id: "2",
    name: "CRISTALTECH INTERNATIONAL LLC",
    state: "Mississippi",
    dateFiled: "04/05/2021",
    age: 4.69,
    fundingCapacity: 375000,
    price: 18999,
    status: "Available"
  },
  {
    id: "3",
    name: "SKYSON GLOBAL TECHNOLOGIES LLC",
    state: "Mississippi",
    dateFiled: "04/05/2021",
    age: 4.69,
    fundingCapacity: 375000,
    price: 18999,
    status: "Available"
  },
  {
    id: "4",
    name: "ALTREX NATIONAL MEDPRO LLC",
    state: "Hawaii",
    dateFiled: "07/08/2020",
    age: 5.45,
    fundingCapacity: 400000,
    price: 19499,
    status: "Available"
  },
  {
    id: "5",
    name: "NEWBLAZE KITCHEN NETWORK LLC",
    state: "Colorado",
    dateFiled: "10/12/2020",
    age: 5.18,
    fundingCapacity: 400000,
    price: 19499,
    status: "Available"
  },
  {
    id: "6",
    name: "HARRIS HAIR SALON LLC",
    state: "Colorado",
    dateFiled: "10/15/2020",
    age: 5.17,
    fundingCapacity: 400000,
    price: 19499,
    status: "Available"
  },
  {
    id: "7",
    name: "EXPRESSFAST TRUCKING INTERNATIONAL LLC",
    state: "Colorado",
    dateFiled: "07/05/2020",
    age: 5.46,
    fundingCapacity: 400000,
    price: 19499,
    status: "Available"
  },
  {
    id: "8",
    name: "BENCHTECH NATIONAL TECHNOLOGIES LLC",
    state: "Hawaii",
    dateFiled: "07/08/2020",
    age: 5.45,
    fundingCapacity: 400000,
    price: 19499,
    status: "Available"
  },
  {
    id: "9",
    name: "USAMWAY NATIONAL BEAUTY PRODUCTS LLC",
    state: "Hawaii",
    dateFiled: "07/08/2020",
    age: 5.45,
    fundingCapacity: 400000,
    price: 19499,
    status: "Available"
  },
  {
    id: "10",
    name: "SKYSILK INTERNATIONAL LLC",
    state: "New Mexico",
    dateFiled: "12/01/2020",
    age: 5.04,
    fundingCapacity: 400000,
    price: 21499,
    status: "Available"
  },
  {
    id: "11",
    name: "TREEKING HEALTHCARE LLC",
    state: "New Mexico",
    dateFiled: "12/01/2020",
    age: 5.04,
    fundingCapacity: 400000,
    price: 21499,
    status: "Available"
  },
  {
    id: "12",
    name: "NINATECH INTERNATIONAL LLC",
    state: "New Mexico",
    dateFiled: "12/01/2020",
    age: 5.04,
    fundingCapacity: 400000,
    price: 21499,
    status: "Available"
  },
  {
    id: "13",
    name: "FELIX LOCAL TARGET EXPERTS INC",
    state: "Florida",
    dateFiled: "07/20/2020",
    age: 5.41,
    fundingCapacity: 550000,
    price: 21999,
    status: "Available"
  },
  {
    id: "14",
    name: "DANATECH NATIONAL TECHNOLOGIES INC",
    state: "Florida",
    dateFiled: "07/20/2020",
    age: 5.41,
    fundingCapacity: 550000,
    price: 21999,
    status: "Available"
  },
  {
    id: "15",
    name: "SEVENTREE NATIONAL MANAGEMENT INC",
    state: "Florida",
    dateFiled: "07/20/2020",
    age: 5.41,
    fundingCapacity: 550000,
    price: 21999,
    status: "Available"
  },
  {
    id: "16",
    name: "OZI SYSTEMS INC",
    state: "Hawaii",
    dateFiled: "12/31/2017",
    age: 8.0,
    fundingCapacity: 475000,
    price: 26499,
    status: "Available"
  },
  {
    id: "17",
    name: "ZCATEGORY TECHNOLOGIES INC",
    state: "Hawaii",
    dateFiled: "12/31/2017",
    age: 8.0,
    fundingCapacity: 475000,
    price: 26499,
    status: "Available"
  },
  {
    id: "18",
    name: "DVALUE INDUSTRIES INC",
    state: "Hawaii",
    dateFiled: "12/31/2017",
    age: 8.0,
    fundingCapacity: 475000,
    price: 26499,
    status: "Available"
  },
  {
    id: "19",
    name: "SKYCLIMBER LOGISTIC INC",
    state: "New York",
    dateFiled: "10/29/2020",
    age: 5.13,
    fundingCapacity: 550000,
    price: 26999,
    status: "Available"
  },
  {
    id: "20",
    name: "CLOUDBOX TECHNOLOGIES INC",
    state: "New York",
    dateFiled: "10/29/2020",
    age: 5.13,
    fundingCapacity: 550000,
    price: 26999,
    status: "Available"
  }
];
