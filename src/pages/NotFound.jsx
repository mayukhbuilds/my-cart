export default function NotFound(){
    return(
        <>
            <div className="min-h-[80vh] flex flex-col justify-center items-center gap-4 px-5 text-center bg-gray-50">
                <h1 className="text-3xl sm:text-5xl font-extrabold text-gray-900">
                    Error! Something, went wrong.
                </h1>
                <p className="text-gray-500 text-lg">This is an error page. </p>
            </div>
        </>
    );
}
