export async function requireAuth(req, res, next) {
  if(!req.session.userId){
    console.log("UnAuthorized access attempted")
    return res.status(401).json({error: "UnAuthorized"})
  }
  next()
}