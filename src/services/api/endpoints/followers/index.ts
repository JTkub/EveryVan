import { addFollower } from "./addFollower";
import { listFollowers } from "./listFollowers";
import { removeFollower } from "./removeFollower";
import { respondFollower } from "./respondFollower";

export const followersApi = {
  list: listFollowers,
  add: addFollower,
  respond: respondFollower,
  remove: removeFollower,
};
