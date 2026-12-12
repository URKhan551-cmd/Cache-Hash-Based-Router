package main 
import (
	"fmt"
)

func hashKey(key string) uint32 {
   var hash uint32

   for i:=0; i< len(key); i++ {
	hash = hash * 31 + uint32(key[i])
   }

   return hash
}

func getShard(key string, serverCount uint32) (uint32, error) {
	if serverCount == 0 {
		return 0, fmt.Errorf("serverCount must be positive")
	}
	return hashKey(key) % serverCount, nil
}

func main(){

	shard, err := getShard("user:101", 3)
	if err != nil {
		panic(err)
	}
	fmt.Println(shard)
}
