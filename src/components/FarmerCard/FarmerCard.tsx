import "./FarmerCard.css";

import front from "../../assets/farmer-front.png";
import back from "../../assets/farmer-id-bg.png";

interface Props {
  formData: any;
}

export default function FarmerCard({ formData }: Props) {
  return (
    <div className="card-preview">

      {/* FRONT CARD */}
      <div
        id="frontCard"
        className="front-card"
        style={{
          backgroundImage: `url(${front})`,
        }}
      >
        <div className="photo-box">
          {formData.photo && (
            <img src={formData.photo} alt="photo" />
          )}
        </div>

        <div className="details">

          <p><b>Name :</b> {formData.englishName}</p>

          <p><b>नाव :</b> {formData.marathiName}</p>

          <p><b>Gender :</b> {formData.gender}</p>

          <p><b>Caste :</b> {formData.caste}</p>

         <p>
  <b>DOB :</b>{" "}
  {formData.dob
    ? formData.dob.split("-").reverse().join("/")
    : ""}
</p>

          <p><b>Aadhaar :</b> {formData.aadhar}</p>

          <p><b>Mobile :</b> {formData.mobile}</p>

        </div>

        <div className="farmerid">
          Farmer ID : {formData.farmerId}
        </div>

      </div>

      {/* BACK CARD */}
      <div
        id="backCard"
        className="back-card"
        style={{
          backgroundImage: `url(${back})`,
        }}
      >
        <div className="back-details">

          <p>
            <b>Address :</b> {formData.address}
          </p>

          <table>
            <thead>
              <tr>
                <th>Village</th>
                <th>Khata</th>
                <th>Khasra</th>
                <th>Land Area</th>
              </tr>
            </thead>

            <tbody>
              {formData.lands?.map((item: any, index: number) => (
                <tr key={index}>
                  <td>{item.village}</td>
                  <td>{item.khata}</td>
                  <td>{item.khasra}</td>
                  <td>{item.land}</td>
                </tr>
              ))}
            </tbody>

          </table>

        </div>
      </div>

    </div>
  );
}