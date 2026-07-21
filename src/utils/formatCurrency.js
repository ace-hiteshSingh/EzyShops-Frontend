export const formatCurrency = (amount) => {

  if (amount === null || amount === undefined) {

    return "₹0";

  }

  return new Intl.NumberFormat(

    "en-IN",

    {

      style: "currency",

      currency: "INR",

      maximumFractionDigits: 0,

    }

  ).format(amount);

};

export const formatNumber = (number) => {

  return new Intl.NumberFormat(

    "en-IN"

  ).format(number);

};

export const calculateDiscount = (

  oldPrice,

  newPrice

) => {

  if (!oldPrice || oldPrice <= newPrice) {

    return 0;

  }

  return Math.round(

    ((oldPrice - newPrice) / oldPrice) * 100

  );

};