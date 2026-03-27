import { Injectable, Param } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { CreateUserDto, UpdateInfo } from 'src/dto/user.dto';

@Injectable()
export class ProfilesService {
    private profiles = [
        {
            id: randomUUID(),
            name: 'Brianna Watts',
            description: `Looking for someone to merge with my heart. I'm a full-stack romantic who
    refactors my feelings until they pass all tests. Bonus points if you can debug my issues
    while we pair program over coffee. Let's commit to something beautiful together.`,
        },
        {
            id: randomUUID(),
            name: 'Jasper Quinn',
            description: `Seeking a partner in crime to compile my heart. Must be comfortable with the
    terminal because I only speak fluent bash. Swipe right if you can appreciate a good kernel
    panic every now and then.`,
        },
        {
            id: randomUUID(),
            name: 'Leo Park',
            description: `You think you know VIM? Try Neovim. I'll make your modal dreams come true. Want
    to escape the matrix and explore the perfect keyboard shortcut for love?`,
        },
    ];


    findAll() {
        return this.profiles
    }


    findOne(id: string) {
        return this.profiles.find(p => p.id === id)
    }


    createProfile(userInfo: CreateUserDto) {
        const newUserInfo = { id: randomUUID(), ...userInfo }
        this.profiles = [...this.profiles, newUserInfo]
        return this.profiles
    }


    updateProfile(id: string, updateInfo: UpdateInfo) {
      const exist = this.profiles.find(p => p.id === id)
      if(!exist) return {}
      this.profiles = this.profiles.map(p => p.id === id ? {...p,...updateInfo} : p)
        return this.profiles
    }

    deleteProfile(id:string){
        const exist = this.profiles.find(p => p.id === id)
        if(!exist) return {message: "Profile not exist"}
        this.profiles = this.profiles.filter(p => p.id !== id)
        return this.profiles
    }


}
