import React, { useReducer, useEffect } from "react";

const FETCH_INIT = "FETCH_INIT";
const FETCH_START = "FETCH_START";
const FETCH_ERROR = "FETCH_ERROR";

const initialState = {
  loading: true,
  data: [],
  error: null,
};

const dataReducer = (state, action) => {
  switch (action.type) {
    case FETCH_INIT:
      return {
        ...state,
        loading: true,
        error: null,
      };

    case FETCH_START:
      return {
        ...state,
        loading: false,
        data: action.payload,
      };

    case FETCH_ERROR:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };

    default:
      return state;
  }
};

const MultiState = () => {
  const [state, dispatch] = useReducer(dataReducer, initialState);

  const dataHandler = async () => {
    try {
      dispatch({ type: FETCH_INIT });

      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users"
      );

      const newData = await response.json();

      dispatch({
        type: FETCH_START,
        payload: newData,
      });
    } catch (error) {
      dispatch({
        type: FETCH_ERROR,
        payload: error.message,
      });
    }
  };

  useEffect(() => {
    dataHandler();
  }, []);

  if (state.loading) return <h2>Loading...</h2>;
  if (state.error) return <h2>Error: {state.error}</h2>;

  return (
    <div>
      {state.data.map((user) => (
        <div key={user.id}>
          <h3>{user.name}</h3>
          <p>{user.email}</p>
        </div>
      ))}
    </div>
  );
};

export default MultiState;