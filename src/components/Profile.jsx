import Avatar from "./Avatar";
function Profile({name, picture}) {
  
  return (
    <>
      <table border={2}>
        <tr>
          <td>Name:</td>
          <td>{name}</td>
        </tr>
        <tr>
          <td>Picture:</td>
          <td>
              <Avatar
                picture={picture}
              />
            </td>
        </tr>
      </table>
    </>
  );
}


export default Profile;