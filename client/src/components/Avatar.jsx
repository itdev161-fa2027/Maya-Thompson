import './Avatar.css'

const Avatar = ({ user }) => {
  return (
    <img className='user-avatar'
        src={user.avatarURL || "https://as1.ftcdn.net/v2/jpg/08/05/28/22/1000_F_805282248_LHUxw7t2pnQ7x8lFEsS2IZgK8IGFXePS.jpg"}/>
);  
}

export default Avatar