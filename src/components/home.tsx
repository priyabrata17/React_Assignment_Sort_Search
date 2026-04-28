import { useEffect } from "react";
import Loader from "./loader/loader";
import { useForm } from "react-hook-form";
import store from "../store/store";

function Home() {
  const { isLoading, users, getData, setValues } = store((state) => state);

  const { register, watch } = useForm({
    defaultValues: {
      sort: "nameA-Z",
      query: "",
    },
  });

  const queryWatch = watch("query").toLowerCase();
  const sortWatch = watch("sort");

  useEffect(() => {
    if (queryWatch.trim()) {
      const timer = setTimeout(() => {
        console.log("debouncing..");
        getData(queryWatch);
      }, 500);
      return () => clearTimeout(timer);
    }
    getData(queryWatch);
  }, [queryWatch]);

  useEffect(() => {
    let sortedValues = [...users];

    if (sortWatch === "nameA-Z") {
      sortedValues.sort((a, b) => a.username.localeCompare(b.username));
    } else if (sortWatch === "nameZ-A") {
      sortedValues.sort((a, b) => b.username.localeCompare(a.username));
    } else if (sortWatch === "idAsc") {
      sortedValues.sort((a, b) => a.id - b.id);
    } else if (sortWatch === "idDec") {
      sortedValues.sort((a, b) => b.id - a.id);
    }

    setValues(sortedValues);
  }, [sortWatch]);

  return (
    <div className="max-w-7xl mx-auto p-6 bg-gray-100 min-h-screen">
      <h1 className="text-4xl font-bold text-center text-gray-800 mb-10">
        Search Sort Project
      </h1>

      <div className="flex flex-wrap gap-4 items-center bg-white p-4 rounded-lg shadow-sm">
        <input
          type="text"
          {...register("query")}
          placeholder="Search user..."
          className="p-2 border rounded-md outline-none focus:ring-1 focus:ring-blue-400"
        />

        <div>
          <label htmlFor="sort" className="mr-2 text-gray-700">
            Sort:
          </label>

          <select
            {...register("sort")}
            id="sort"
            className="border rounded-md p-2 outline-none"
          >
            <option value="nameA-Z">Name A-Z</option>
            <option value="nameZ-A">Name Z-A</option>
            <option value="idAsc">Id Ascending</option>
            <option value="idDec">Id Descending</option>
          </select>
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 mt-8">
        {isLoading ? (
          <div className="col-span-4 py-10">
            <Loader />
          </div>
        ) : (
          users.map((data) => (
            <div
              key={data.id}
              className="bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition"
            >
              <h3 className="text-lg font-semibold text-blue-600 mb-2">
                {data.username}
              </h3>

              <p className="text-sm text-gray-700">Id: {data.id}</p>
              <p className="text-sm text-gray-700">Email: {data.email}</p>
              <p className="text-sm text-gray-700">Phone: {data.phone}</p>
              <p className="text-sm text-gray-700">Website: {data.website}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Home;
