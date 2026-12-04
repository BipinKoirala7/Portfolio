import profile from "@/lib/profile.json";
import projects from "@/lib/projects.json";
import { Project, User } from "@/lib/types";

export function getProfileData(): User{
  return profile.user;
}

export function getProjectsData(): Project[]{
  return projects;
}