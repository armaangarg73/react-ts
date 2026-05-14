import * as React from "react";

export interface FreeAPIGetRandomUserResponse {
  statusCode: number;
  data: {
    id: number;
    uid: string;
    password: string;
    first_name: string;
    last_name: string;
    username: string;
    email: string;
    avatar: string;
    gender: string;
    phone_number: string;
    social_insurance_number: string;
    date_of_birth: string;
    employment: {
      title: string;
      key_skill: string;
    };
    address: {
      city: string;
      street_name: string;
      street_address: string;
      zip_code: string;
      state: string;
      country: string;
      coordinates: {
        lat: number;
        lng: number;
      };
    };
    credit_card: {
      cc_number: string;
    };
    subscription: {
      plan: string;
      status: string;
      payment_method: string;
      term: string;
    };
  }[];
  message: string;
  success: boolean;
}

export function useRandomUser() {
  const [user, setUser] = React.useState<
    null | FreeAPIGetRandomUserResponse["data"]
  >();

  const [isFetching, setIsFetching] = React.useState<boolean>(false);
  const [error , setError] = React.useState<null | string>(null);

  async function fetchRandomUser() {
    setIsFetching(true);
    try {
      const rawResponse = await fetch(
        "https://api.freeapi.app/api/v1/public/randomusers",
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        },
      );
      setError(null)
      const response = await rawResponse.json();
      if (response.data && response.success) {
        setUser(response.data);
      }
    } catch (error) {
      console.log(error);
      setError("Something went wrong")
    }finally{
      setIsFetching(false)
    }
  }

  return {
    user,
    fetchRandomUser,
    isFetching,
    error
  };
}
