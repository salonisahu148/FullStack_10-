const Studentdetails = (studentdata) => {
  return (
    <>
      <div className="border rounded p-5  ">
        <div className="text-2xl">Student Details</div>
        <p>
          <span className="font-bold">Name : </span>
          <span>{studentdata.Name}</span>
        </p>
        <p>
          <span className="font-bold">Age : </span>
          <span>{studentdata.Age}</span>
        </p>
      </div>
    </>
  );
};

export default Studentdetails;
