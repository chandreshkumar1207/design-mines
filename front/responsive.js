jQuery(document).ready(function(){
	jQuery('#SmallMenu').click(function(){
		jQuery(this).next().slideToggle();
	});
	
	jQuery('.sub-child .parentLink').click(function(){		
		jQuery(this).next().toggle();
		return false;
	});	
	
});