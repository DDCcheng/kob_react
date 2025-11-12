import { AcGameObject }  from "/static/js/ac_game_object/base.js";

export class Player extends AcGameObject{
    constructor(root,info){
        super();
        
        this.root=root;
        this.id=info.id;
        this.x=info.x;
        this.y=info.y;
        this.width=info.width;
        this.height=info.height;
        this.color=info.color;
        this.direction=1; // 1表示向右，-1表示向左

        this.vx=0; // 水平速度 
        this.vy=0; // 垂直速度
        this.speedx=400;
        this.speedy=-1000;
        
        this.gravity=50; // 重力加速度
        this.pressed_keys=this.root.game_map.controller.pressed_keys;
        this.ctx=this.root.game_map.ctx;

        this.status=3  // 0:idle, 1: move_forward , 2: move_back, 3: jump,
        //  4: attack ,5 :being_attacked, 6: dead

        this.animations=new Map();
        this.frame_current_cnt=0;   
        this.attack_box={
            offset_x:120,
            offset_y:40,
            width:100, 
            height:20,
        };

        this.hp=100;
        this.$hp=this.root.$kof.find(`.kof-head-hp-${this.id}>div`);
        this.$hp_div=this.$hp.find(`div`);
    }   

    start(){
        
    }  
    
    update_move(){
        this.vy+=this.gravity;
        this.x+=this.vx*this.time_delta/1000;
        this.y+=this.vy*this.time_delta/1000;

        let[a,b]=this.root.players;
        if(a!==this) [a,b]=[b,a];
        let r1={
            x1:a.x,
            y1:a.y,
            x2:a.x+a.width,
            y2:a.y+a.height,
        }
        let r2={
            x1:b.x,
            y1:b.y,
            x2:b.x+b.width,
            y2:b.y+b.height,
        }
        if(this.is_collision(r1,r2)){
            //碰撞以后推着对方往前走
            b.x+=this.vx*this.time_delta/1000/2;
            b.y+=this.vy*this.time_delta/1000/2;

            a.x-=this.vx*this.time_delta/1000/2;
            a.y-=this.vy*this.time_delta/1000/2;
        }
        if(this.y>450){
            this.y=450;
            this.vy=0;
            if(this.status===3) this.status=0;
            
        }
        if(this.x<0){
            this.x=0;
        }else if(this.x+this.width>this.root.game_map.$canvas.width()){
            this.x=this.root.game_map.$canvas.width()-this.width;
        }

    }

    update_control(){   

        let w,a,d,space;
        if(this.id===0){
            w=this.pressed_keys.has("w");
            a=this.pressed_keys.has("a");
            d=this.pressed_keys.has("d");
            space=this.pressed_keys.has(" ");
        }
        else{
            w=this.pressed_keys.has("ArrowUp");
            a=this.pressed_keys.has("ArrowLeft");
            d=this.pressed_keys.has("ArrowRight");
            space=this.pressed_keys.has("Enter");
        }

        if (this.status===0 || this.status===1|| this.status===2){
            if(space){
                this.status=4; // attack
                this.vx=0;
                this.frame_current_cnt=0;
            }
            else if (w){
                if(d){
                    this.vx=this.speedx;
                } else if(a){
                    this.vx=-this.speedx;
                } else{
                    this.vx=0;
                }
                this.vy=this.speedy;
                this.status=3; // jump
            } else if(d){
                this.vx=this.speedx;
                this.status=1; // move forward
            } else if(a){
                this.vx=-this.speedx;
                this.status=1; // move back
            } else{
                this.vx=0;
                this.status=0; // idle
            }
        }
    }

    update_direction(){
        if(this.status===6){
            return;
        }
        let players=this.root.players;
        if(players[0]&&players[1]){
            let me=this, you=players[1 - this.id];
            if(me.x<you.x){
                me.direction=1;
            } else{
                me.direction=-1;
            }
        }
    }

    is_collision(r1,r2){
        if(Math.max(r1.x1,r2.x1)>Math.min(r1.x2,r2.x2)){
            return false;
        }
        if(Math.max(r1.y1,r2.y1)>Math.min(r1.y2,r2.y2)){
            return false;
        }
        return true;
    }

    is_attacked(){

        if(this.status===6){
            return;
        }
        this.status=5;
        this.frame_current_cnt=0;
        this.hp=Math.max(this.hp-50,0);

        this.$hp_div.animate({
        width: this.$hp.parent().width()*this.hp/100
        }, 300);

        this.$hp.animate({
        width: this.$hp.parent().width()*this.hp/100
        }, 800);

        if(this.hp<=0){
            this.status=6;
            this.frame_current_cnt=0;
        }
    }

    update_attack(){
        if(this.status===4&&this.frame_current_cnt===18){
            let me=this, you =this.root.players[1 - this.id];
            let r1;
            if(this.direction>0){
                r1={
                    x1:me.x+me.attack_box.offset_x,
                    y1:me.y+me.attack_box.offset_y,
                    x2:me.x+me.attack_box.offset_x+me.attack_box.width,
                    y2:me.y+me.attack_box.offset_y+me.attack_box.height,
                };
            }else{
                r1={
                    x1:me.x+me.width - me.attack_box.offset_x - me.attack_box.width,
                    y1:me.y+me.attack_box.offset_y,
                    x2:me.x+me.width - me.attack_box.offset_x,
                    y2:me.y+me.attack_box.offset_y+me.attack_box.height,
                }
            }

            let r2={
                x1:you.x,
                y1:you.y,
                x2:you.x+you.width,
                y2:you.y+you.height,
            };
            if(this.is_collision(r1,r2)){
                you.is_attacked();
            }
        }
    }

    update(){
        this.update_control();
        this.update_move();
        this.update_direction();
        this.update_attack();
        this.render();
    }

    render(){
    
        // if(this.direction===1){
        //     this.ctx.fillStyle="red";
        //     this.ctx.fillRect(this.x+this.attack_box.offset_x,this.y+this.attack_box.offset_y,this.attack_box.width,this.attack_box.height);
        // } else{
        //     this.ctx.fillStyle="red";
        //     this.ctx.fillRect(this.x+this.width - this.attack_box.offset_x-this.attack_box.width ,this.y+this.attack_box.offset_y,this.attack_box.width,this.attack_box.height);
        // }

        let status=this.status;

        if(this.status===1 &&this.direction*this.vx<0){
            status=2;
        }

        let obj=this.animations.get(status);
        if(obj&&obj.loaded){
            if(this.direction===1){
                let k=parseInt(this.frame_current_cnt/obj.frame_rate)%obj.frame_cnt;
                let image=obj.gif.frames[k].image;
                this.ctx.drawImage(image,this.x,this.y+obj.offset_y,image.width*obj.scale,image.height*obj.scale);
            }else{
                this.ctx.save();
                this.ctx.scale(-1,1);
                this.ctx.translate(-this.root.game_map.$canvas.width(),0);

                let k=parseInt(this.frame_current_cnt/obj.frame_rate)%obj.frame_cnt;
                let image=obj.gif.frames[k].image;
                this.ctx.drawImage(image,this.root.game_map.$canvas.width()-this.x-this.width,this.y+obj.offset_y,image.width*obj.scale,image.height*obj.scale);

                this.ctx.restore();
            }
            
        }
        if(this.status===4||this.status===5||this.status===6){ // attack  
            if(parseInt(this.frame_current_cnt/obj.frame_rate)===(obj.frame_cnt-1)){
                if(this.status===6){
                    this.frame_current_cnt--;
                }else{
                    this.status=0;
                }
                
            } 
        }
        this.frame_current_cnt++;
    }
}