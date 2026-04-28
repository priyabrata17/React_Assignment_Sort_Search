import { Audio } from "react-loader-spinner";

export default function Loader() {
  return (
    <div className="flex justify-center min-w-max">
      <Audio
        height="40"
        width="40"
        color="#4fa94d"
        ariaLabel="audio-loading"
        wrapperStyle={{}}
        wrapperClass="wrapper-class"
        visible={true}
      />
    </div>
  );
}
