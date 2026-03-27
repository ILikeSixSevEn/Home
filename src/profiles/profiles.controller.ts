import { Controller, Get,Query,Param ,Post,Body,Put,Delete,HttpCode,HttpStatus} from '@nestjs/common';
import { CreateUserDto ,UpdateProfileDto } from 'src/dto/user.dto';
import { ProfilesService } from './profiles.service';
@Controller('profiles')
export class ProfilesController {
    constructor(private profileService : ProfilesService ) {}

    //Get /pofiles
    //@QUery() : sau dau ?
   @Get()
   findAll(){
    return this.profileService.findAll()
   }

   //Get /param
   @Get(':id')
   findOne(@Param('id') id :string){
    return this.profileService.findOne(id)
   }


   //Post /profiles
  @Post()
  createProfile(@Body() userInfo:CreateUserDto){
    return this.profileService.createProfile(userInfo)
  }



  //Put /update
  @Put(':id')
  updateProfile(@Param('id') id:string , @Body() userInfo:UpdateProfileDto){
    return this.profileService.updateProfile(id,userInfo)
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  deleteProfile(@Param('id') id: string){
    return this.profileService.deleteProfile(id)
  }





}




