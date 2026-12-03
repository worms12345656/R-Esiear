import PostList from "../Components/homePost/postList";
function Login() {
  return (
    <div className="w-screen bg-bg-form-1">
      <div className="w-full px-[20px] sm:px-0"></div>
      <div className="max-w-[870px] ml-auto mr-auto mb-10">
        <div className=" text-base font-semibold mt-[25px]">
          Popular real estate locations
        </div>
        <div className="mt-2 mr-6">
          <PostList />
        </div>
        <a
          href="/user/post"
          className="w-full flex justify-center text-sm font-semibold text-[#00A868] cursor-pointer "
        >
          View more
        </a>
      </div>
    </div>
  );
}

export default Login;
